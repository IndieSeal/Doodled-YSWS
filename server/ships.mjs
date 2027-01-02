import express from 'express'
import crypto from 'node:crypto'

const HT = 'https://hackatime.hackclub.com'
const MIN_SECONDS = 2 * 60 * 60
const MIN_NEW_SECONDS = 60 * 60 // to ship again after an approval
const PER_HOUR = Number(process.env.DOOBLOONS_PER_HOUR) || 50
const ART_MULTIPLIER = Number(process.env.ART_MULTIPLIER) || 1.1
const OPEN = ['pending', 'requeued']
const OUTCOMES = {
  'review.approved': 'approved', 'review.changes': 'changes', 'review.rejected': 'rejected',
  'review.reverted': 'reverted', 'review.requeued': 'requeued',
}

// The reviewer's "Art lapse" checkbox in Ari adds the bonus
const hasArtBonus = (fields = []) => fields.some((f) =>
  String(f.key).toLowerCase().replace(/[^a-z]/g, '') === 'artlapse' && f.value === true)

function signedByAri(req) {
  const ts = req.get('x-ari-timestamp'), delivery = req.get('x-ari-delivery-id')
  const given = Buffer.from(req.get('x-ari-signature') ?? '')
  if (!ts || !delivery || !(Math.abs(Date.now() / 1000 - Number(ts)) <= 300)) return false
  const expected = Buffer.from(crypto.createHmac('sha256', process.env.ARI_OUTBOUND_SECRET)
    .update(`${ts}.${delivery}.`).update(req.body).digest('hex'))
  return given.length === expected.length && crypto.timingSafeEqual(given, expected)
}

// Must be registered before express.json(): the signature covers the raw bytes
export function ariWebhook(app, sql) {
  app.post('/webhooks/ari', express.raw({ type: '*/*', limit: '5mb' }), async (req, res) => {
    if (!process.env.ARI_OUTBOUND_SECRET) return res.status(503).send('Not configured')
    if (!Buffer.isBuffer(req.body) || !signedByAri(req)) return res.status(401).send('Bad signature')

    let data
    try { data = JSON.parse(req.body) } catch { return res.status(400).send('Bad JSON') }
    const status = OUTCOMES[data.event]
    if (!status) return res.json({ ok: true })
      
    // Ari's test event is for no real project, so just accept it
    if (!String(data.external_id).startsWith('doodled-')) return res.json({ ok: true })

    const projectId = Number(String(data.external_id).replace('doodled-', '')) || 0

    const found = await sql.begin(async (tx) => {
      const [fresh] = await tx`INSERT INTO ari_deliveries (id)
        VALUES (${req.get('x-ari-delivery-id')}) ON CONFLICT DO NOTHING RETURNING id`
      if (!fresh) return true

      const [ship] = await tx`SELECT * FROM ships
        WHERE project_id = ${projectId} AND (ari_id = ${String(data.id)} OR ari_id IS NULL)
        ORDER BY ari_id IS NULL, id DESC LIMIT 1 FOR UPDATE`
      if (!ship) throw new Error(`No ship for Ari ${data.id}`)

      // Ari's time only covers work since the last approved ship of this project
      const seconds = status === 'approved' ? Math.round(data.review?.approved_seconds ?? 0) : 0
      const bonus = hasArtBonus(data.review?.fields) ? ART_MULTIPLIER : 1
      const target = Math.round(seconds / 3600 * PER_HOUR * bonus)

      const [user] = await tx`SELECT doobloons FROM users WHERE id = ${ship.user_id} FOR UPDATE`
      // A reverted approval takes the Doobloons back, but never below zero
      const balance = Math.max(user.doobloons + target - ship.paid, 0)
      const [project] = await tx`SELECT title FROM projects WHERE id = ${ship.project_id}`
      await tx`SELECT set_config('doodled.reason', ${`Review ${status}: ${project.title}`}, true)`
      await tx`UPDATE users SET doobloons = ${balance} WHERE id = ${ship.user_id}`
      await tx`UPDATE ships SET status = ${status}, ari_id = ${String(data.id)}, seconds = ${seconds},
        paid = ${ship.paid + balance - user.doobloons},
        note = ${data.review?.note_to_maker || null}, decided_at = now() WHERE id = ${ship.id}`
      return true
    }).catch((err) => {
      console.error('Ari webhook failed:', err.message)
      return false
    })
    // A 5xx makes Ari try again later
    if (!found) return res.status(503).send('Try again')
    res.json({ ok: true })
  })
}

// Every request to Ari is signed with the ingest secret
function sendToAri(path, body) {
  const ts = Math.floor(Date.now() / 1000)
  const signature = crypto.createHmac('sha256', process.env.ARI_INGEST_SECRET)
    .update(`${ts}.${body}`).digest('hex')
  return fetch(`${process.env.ARI_INGEST_URL}${path}`, {
    method: 'POST', body, signal: AbortSignal.timeout(15000),
    headers: {
      'Content-Type': 'application/json',
      'X-Ari-Timestamp': String(ts), 'X-Ari-Signature': signature,
    },
  }).then(async (r) => ({ ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) }))
    .catch((err) => ({ ok: false, status: 0, data: { error: err.message } }))
}

export function sendToAriWithdraw(projectId) {
  return sendToAri('/withdraw', JSON.stringify({ external_id: `doodled-${projectId}` }))
}

export { OPEN }

export function shipRoutes(app, sql, canSubmit) {
  // Everything the Home page should tell you about, newest first
  app.get('/api/notifications', async (req, res) => {
    const ships = await sql`
      SELECT ships.id, projects.title, ships.status, ships.note, ships.seconds, ships.paid,
             ships.decided_at AS date
      FROM ships JOIN projects ON projects.id = ships.project_id
      WHERE ships.user_id = ${req.user.id}
        AND ships.status IN ('approved', 'changes', 'rejected')
      ORDER BY ships.decided_at DESC NULLS LAST LIMIT 20`
    const orders = await sql`
      SELECT id, item_name, price, status, COALESCE(updated_at, created_at) AS date
      FROM orders WHERE user_id = ${req.user.id} ORDER BY date DESC LIMIT 20`
    // Only changes made by hand from Manage users. Reviews and orders are listed above
    const edits = await sql`
      SELECT id, amount, reason, created_at AS date FROM doobloon_log
      WHERE user_id = ${req.user.id} AND reason LIKE 'Admin:%' ORDER BY id DESC LIMIT 20`

    const results = { approved: 'was approved', changes: 'needs changes', rejected: 'was rejected' }
    const states = { pending: 'was ordered', fulfilled: 'was fulfilled', refunded: 'was refunded' }
    const amounts = { pending: '-', fulfilled: '', refunded: '+' }
    const items = [
      ...ships.map((s) => ({
        key: `ship-${s.id}-${s.status}-${s.date?.getTime()}`, title: s.title, summary: results[s.status], date: s.date,
        lines: [
          s.status === 'approved' &&
            `${(s.seconds / 3600).toFixed(1)} approved hours · +${s.paid} Doobloons`,
          s.note && `Reviewer: ${s.note}`,
        ].filter(Boolean),
      })),
      ...orders.map((o) => ({
        key: `order-${o.id}-${o.status}`, title: o.item_name, summary: states[o.status] ?? o.status,
        date: o.date, lines: [`${amounts[o.status] ?? ''}${o.price} Doobloons`],
      })),
      ...edits.map((e) => ({
        key: `edit-${e.id}`, title: `${e.amount > 0 ? '+' : ''}${e.amount} Doobloons`,
        summary: 'from an admin', date: e.date, lines: [e.reason.replace('Admin: ', 'Reason: ')],
      })),
    ]
    items.sort((a, b) => (b.date ?? 0) - (a.date ?? 0))
    const reads = await sql`SELECT key FROM notification_reads WHERE user_id = ${req.user.id}`
    const read = new Set(reads.map((r) => r.key))
    res.json(items.slice(0, 20).map((n) => ({ ...n, read: read.has(n.key) })))
  })

  app.put('/api/notifications/:key/read', async (req, res) => {
    await sql`INSERT INTO notification_reads (user_id, key)
      VALUES (${req.user.id}, ${req.params.key}) ON CONFLICT DO NOTHING`
    res.json({ ok: true })
  })

  // Only projects that were never shipped can be deleted
  app.delete('/api/projects/:id', async (req, res) => {
    const result = await sql.begin(async (tx) => {
      // Locking the project stops it being shipped while it is deleted
      const [project] = await tx`SELECT id FROM projects
        WHERE id = ${Number(req.params.id) || 0} AND user_id = ${req.user.id} FOR UPDATE`
      if (!project) return 404
      const [ship] = await tx`SELECT id FROM ships WHERE project_id = ${project.id} LIMIT 1`
      if (ship) return 409
      await tx`DELETE FROM projects WHERE id = ${project.id}`
      return 200
    })
    if (result === 404) return res.status(404).json({ error: 'Not found' })
    if (result === 409) return res.status(409).json({ error: 'Shipped projects cannot be deleted' })
    res.json({ ok: true })
  })

  app.post('/api/projects/:id/ship', async (req, res) => {
    const fail = (status, error) => res.status(status).json({ error })
    if (!process.env.ARI_INGEST_URL || !process.env.ARI_INGEST_SECRET) {
      return fail(503, 'Shipping is not set up yet')
    }

    const [project] = await sql`SELECT * FROM projects
      WHERE id = ${Number(req.params.id) || 0} AND user_id = ${req.user.id}`
    if (!project) return fail(404, 'Not found')
    if (!await canSubmit(req.user.hc_id)) return fail(403, 'Not eligible')

    const missing = Object.entries({
      title: project.title, description: project.description, 'repository link': project.code_url,
      'demo link': project.demo_url, image: project.image_url,
      'Hackatime project': project.hackatime_projects.length,
      'AI disclosure': project.ai_disclosure,
    }).filter(([, value]) => !value || !String(value).trim()).map(([name]) => name)
    if (missing.length) return fail(400, `Still missing: ${missing.join(', ')}`)

    const [maker] = await sql`SELECT name, email, slack_id, hackatime_token
      FROM users WHERE id = ${req.user.id}`
    if (!maker.slack_id) return fail(400, 'Your account needs a Slack ID, try logging in again')
    if (!maker.hackatime_token) return fail(400, 'Connect Hackatime first')

    const headers = { Authorization: `Bearer ${maker.hackatime_token}` }
    const query = new URLSearchParams({ start: process.env.HACKATIME_START })
    const tracked = await fetch(`${HT}/api/v1/authenticated/projects?${query}`, { headers })
    if (!tracked.ok) return fail(502, 'Could not read Hackatime, try reconnecting it')
    const seconds = (await tracked.json()).projects
      .filter((p) => project.hackatime_projects.includes(p.name))
      .reduce((sum, p) => sum + p.total_seconds, 0)
    const [last] = await sql`SELECT tracked FROM ships
      WHERE project_id = ${project.id} AND status = 'approved' ORDER BY id DESC LIMIT 1`
    if (seconds < MIN_SECONDS) return fail(400, 'You need at least 2 hours on Hackatime')
    if (last && seconds - last.tracked < MIN_NEW_SECONDS) {
      return fail(400, 'You need at least 1 new hour since your last approval')
    }

    // Locking the user stops a double click, or two projects claiming the same time
    const result = await sql.begin(async (tx) => {
      await tx`SELECT id FROM users WHERE id = ${req.user.id} FOR UPDATE`
      const [open] = await tx`SELECT id FROM ships
        WHERE project_id = ${project.id} AND status = ANY(${OPEN})`
      if (open) return { error: 'This project is already in review' }
      const [taken] = await tx`SELECT id FROM ships
        WHERE user_id = ${req.user.id} AND project_id <> ${project.id}
        AND status = ANY(${[...OPEN, 'approved']})
        AND hackatime_projects && ${project.hackatime_projects}::text[]`
      if (taken) return { error: 'That Hackatime project was already shipped with another project' }
      const [shipped] = await tx`SELECT id FROM ships
        WHERE project_id = ${project.id} AND status = 'approved' LIMIT 1`
      const [ship] = await tx`INSERT INTO ships (project_id, user_id, hackatime_projects, tracked)
        VALUES (${project.id}, ${req.user.id}, ${project.hackatime_projects},
                ${Math.round(seconds)}) RETURNING id`
      return { ship, isUpdate: Boolean(shipped) }
    })
    if (result.error) return fail(409, result.error)

    const me = await fetch(`${HT}/api/v1/authenticated/me`, { headers })
      .then((r) => r.ok ? r.json() : null).catch(() => null)
    const body = JSON.stringify({
      external_id: `doodled-${project.id}`,
      title: project.title,
      description: project.description,
      repo_url: project.code_url,
      demo_url: project.demo_url,
      thumbnail_url: project.image_url,
      track: 'software',
      // Ari shows these to reviewers as extra context
      meta: {
        'AI disclosure': project.ai_disclosure,
        ...(project.reviewer_notes && { 'Notes for reviewer': project.reviewer_notes }),
      },
      hackatime_projects: project.hackatime_projects,
      is_update: result.isUpdate,
      maker: {
        name: maker.name, email: maker.email, slack_id: maker.slack_id,
        ...(me?.id && { hackatime_id: String(me.id) }),
      },
    })
    const sent = await sendToAri('', body)

    // 409 with an id means Ari already holds this ship, so keep our record of it
    if (!sent.ok && !(sent.status === 409 && sent.data.id)) {
      console.error('Ari rejected a ship:', sent.status, sent.data)
      await sql`DELETE FROM ships WHERE id = ${result.ship.id} AND ari_id IS NULL`
      return fail(502, 'Could not send to review, try again later')
    }
    await sql`UPDATE ships SET ari_id = ${String(sent.data.id)} WHERE id = ${result.ship.id}`
    const [ship] = await sql`SELECT status AS ship_status, note AS ship_note
      FROM ships WHERE id = ${result.ship.id}`
    res.json(ship)
  })
}
