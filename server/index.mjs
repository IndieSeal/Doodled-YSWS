import express from 'express'
import cookieParser from 'cookie-parser'
import crypto from 'node:crypto'

import postgres from 'postgres'
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import { storeRoutes } from './store.mjs'
import { orderRoutes } from './orders.mjs'
import { adminRoutes } from './admin.mjs'
import { ariWebhook, shipRoutes } from './ships.mjs'
const sql = postgres(process.env.DATABASE_URL)

// R2 speaks the S3 API. Keys are read from AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY
const s3 = new S3Client({
  region: process.env.AWS_DEFAULT_REGION || 'auto',
  endpoint: process.env.AWS_ENDPOINT_URL_S3,
  forcePathStyle: true,
  requestChecksumCalculation: 'WHEN_REQUIRED',
})

const hash = (t) => crypto.createHash('sha256').update(t).digest('hex')

const app = express()
app.use(cookieParser())
ariWebhook(app, sql) // before express.json(), it needs the raw body
app.use(express.json())

const HC = 'https://auth.hackclub.com'
const REDIRECT = process.env.REDIRECT_URI
const { CLIENT_ID, CLIENT_SECRET } = process.env

async function getProfile(slackId) {
  const none = { avatar: null, username: null }
  if (!slackId) return none
  try {
    const res = await fetch(`https://cachet.dunkirk.sh/users/${slackId}`,
      { signal: AbortSignal.timeout(5000) })
    if (res.status !== 200) return none
    const d = await res.json()
    return {
      avatar: d.imageUrl ?? null,
      username: d.displayName && d.displayName !== 'Unknown' ? d.displayName : null,
    }
  } catch {
    return none
  }
}

const profiles = new Map()
async function cachedProfile(slackId) {
  if (profiles.has(slackId)) return profiles.get(slackId)
  const profile = await getProfile(slackId)
  if (profile.avatar) profiles.set(slackId, profile)
  return profile
}

export async function inviteToChannels(slackId) {
  if (!slackId) return
  const channels = ['C0CEBC5EWD9', 'C0D1EB7SMBP', 'C0CUH63MZ3M'] // channels where users are added
  for (const channel of channels) {
    try {
      const res = await fetch('https://slack.com/api/conversations.invite', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.SLACK_BOT_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ channel, users: slackId }),
        signal: AbortSignal.timeout(5000),
      })
      const data = await res.json()
      if (!data.ok && data.error !== 'already_in_channel') console.error(channel, data.error)
    } catch (err) {
      console.error(channel, err.message)
    }
  }
}

// 1. Send the user to Hack Club
app.get('/auth/login', (req, res) => {
  const state = crypto.randomUUID()
  res.cookie('state', state, { httpOnly: true, sameSite: 'lax' })
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT,
    response_type: 'code',
    scope: 'openid email name profile slack_id verification_status address birthdate',
    state,
  })
  res.redirect(`${HC}/oauth/authorize?${params}`)
})

// 2. Hack Club sends them back with a code
app.get('/auth/callback', async (req, res) => {
  const { code, state } = req.query
  if (!code || !state || state !== req.cookies.state) {
    return res.status(400).send('Invalid login, try again')
  }
  res.clearCookie('state')

  // 3. Trade the code for a token
  const tokenRes = await fetch(`${HC}/oauth/token`, {
    method: 'POST',
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      redirect_uri: REDIRECT,
      code,
      grant_type: 'authorization_code',
    }),
  })
  if (!tokenRes.ok) return res.status(502).send('Token request failed')
  const { access_token } = await tokenRes.json()

  // 4. Use the token to get your info
  const meRes = await fetch(`${HC}/api/v1/me`, {
    headers: { Authorization: `Bearer ${access_token}` },
  })
  if (!meRes.ok) return res.status(502).send('Could not get your info')
  const { identity } = await meRes.json()

  if (identity.ysws_eligible === false ||
    !['verified', 'pending'].includes(identity.verification_status)) {
    return res.status(403).send('You need to be verified with Hack Club')
  }

  const name = `${identity.first_name} ${identity.last_name}`
  const { username } = await getProfile(identity.slack_id)
  const [user] = await sql`
    INSERT INTO users (hc_id, name, email, slack_id, verification_status, username)
    VALUES (${identity.id}, ${name}, ${identity.primary_email},
            ${identity.slack_id}, ${identity.verification_status}, ${username})
    ON CONFLICT (hc_id) DO UPDATE SET
      name = EXCLUDED.name,
      username = COALESCE(EXCLUDED.username, users.username),
      email = EXCLUDED.email,
      slack_id = EXCLUDED.slack_id,
      verification_status = EXCLUDED.verification_status
    RETURNING id, (xmax = 0) AS is_new
  `

  const address = identity.addresses?.find((a) => a.primary) ?? identity.addresses?.[0]
  await sql`UPDATE users SET
    birthday = ${identity.birthday ?? null},
    address = ${address ? sql.json(address) : null}
    WHERE id = ${user.id}`

  const token = crypto.randomBytes(32).toString('hex')
  await sql`
    INSERT INTO sessions (token_hash, user_id, expires_at)
    VALUES (${hash(token)}, ${user.id}, now() + interval '7 days')
  `
  res.cookie('session', token, {
    httpOnly: true, secure: true, sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })

  if (user.is_new) inviteToChannels(identity.slack_id)
  res.redirect(process.env.FRONTEND_URL)
})

app.get('/auth/me', async (req, res) => {
  const token = req.cookies.session
  if (!token) return res.json({ user: null })

  const [user] = await sql`
    SELECT users.name, users.username, users.email, users.verification_status, users.slack_id,
       users.birthday::text AS birthday, users.address
    FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE token_hash = ${hash(token)} AND expires_at > now()
  `
  if (!user) return res.json({ user: null })
  const { avatar } = await cachedProfile(user.slack_id)
  res.json({ user: { ...user, avatar } })
})

app.post('/auth/logout', async (req, res) => {
  const token = req.cookies.session
  if (token) {
    await sql`DELETE FROM sessions WHERE token_hash = ${hash(token)}`
  }
  res.clearCookie('session')
  res.json({ ok: true })
})

async function sessionUser(req) {
  const token = req.cookies.session
  if (!token) return null
  const [user] = await sql`
    SELECT users.id, users.hc_id FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE token_hash = ${hash(token)} AND expires_at > now()`
  return user ?? null
}

async function canSubmit(hcId) {
  const res = await fetch(`${HC}/api/external/check?${new URLSearchParams({ idv_id: hcId })}`)
  if (!res.ok) return false
  const { result } = await res.json()
  return ['verified_eligible', 'pending'].includes(result)
}

const isLink = (s) => typeof s === 'string' && /^https?:\/\//.test(s)

app.use('/api', async (req, res, next) => {
  req.user = await sessionUser(req)
  if (!req.user) return res.status(401).json({ error: 'Please sign in' })
  next()
})

app.post('/api/slack/invite', async (req, res) => {
  const [user] = await sql`SELECT slack_id FROM users WHERE id = ${req.user.id}`
  await inviteToChannels(user.slack_id)
  res.json({ ok: true })
})

const TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp']

app.post('/api/upload', express.raw({ type: TYPES, limit: '5mb' }), async (req, res) => {
  if (!Buffer.isBuffer(req.body)) return res.status(400).send('Use PNG, JPG, GIF or WebP')
  if (!await canSubmit(req.user.hc_id)) return res.status(403).send('Not eligible')

  const type = req.get('content-type')
  const key = `projects/${crypto.randomUUID()}.${type.split('/')[1]}`
  try {
    await s3.send(new PutObjectCommand({
      Bucket: process.env.R2_BUCKET, Key: key, Body: req.body, ContentType: type,
    }))
  } catch (err) {
    console.error('R2 upload failed:', err.name, err.message)
    return res.status(502).send('Upload failed')
  }
  res.json({ url: `${process.env.R2_PUBLIC_URL.replace(/\/$/, '')}/${key}` })
})

import { GetObjectCommand } from '@aws-sdk/client-s3'

app.get('/projects/:file', async (req, res) => {
  try {
    const data = await s3.send(new GetObjectCommand({
      Bucket: process.env.R2_BUCKET,
      Key: `projects/${req.params.file}`,
    }))
    if (data.ContentType) res.set('Content-Type', data.ContentType)
    res.set('Cache-Control', 'public, max-age=31536000, immutable')
    data.Body.pipe(res)
  } catch (err) {
    if (err.name === 'NoSuchKey') return res.status(404).send('Image not found')
    console.error('R2 fetch failed:', err)
    res.status(502).send('Failed to load image')
  }
})

app.get('/api/projects', async (req, res) => {
  res.json(await sql`
    SELECT projects.*, ship.status AS ship_status, ship.note AS ship_note,
      (SELECT tracked FROM ships WHERE project_id = projects.id AND status = 'approved'
        ORDER BY id DESC LIMIT 1) AS approved_tracked
    FROM projects
    LEFT JOIN LATERAL (SELECT status, note FROM ships
      WHERE project_id = projects.id ORDER BY id DESC LIMIT 1) ship ON true
    WHERE user_id = ${req.user.id} ORDER BY created_at DESC`)
})

function readProject(body = {}) {
  const { title, description, demo_url, code_url, image_url, shared, hackatime_projects } = body
  const ai = String(body.ai_disclosure ?? '').trim(), notes = String(body.reviewer_notes ?? '').trim()
  // Only the title and description are needed to save. Shipping checks the rest
  const badLink = (url) => url && !isLink(url)
  if (!title?.trim() || !description?.trim() ||
      badLink(demo_url) || badLink(code_url) || badLink(image_url) ||
      ai.length > 2000 || notes.length > 2000) return null
  const names = Array.isArray(hackatime_projects)
    ? hackatime_projects.filter((n) => typeof n === 'string') : []
  return { title, description, demo_url: demo_url || '', code_url: code_url || '',
    image_url: image_url || null, shared: shared === true && Boolean(demo_url), names,
    ai_disclosure: ai, reviewer_notes: notes }
}

app.post('/api/projects', async (req, res) => {
  const p = readProject(req.body)
  if (!p) return res.status(400).json({ error: 'Check your fields' })
  if (!await canSubmit(req.user.hc_id)) return res.status(403).json({ error: 'Not eligible' })
  const [project] = await sql`
    INSERT INTO projects (user_id, title, description, demo_url, code_url, image_url, shared,
                          hackatime_projects, ai_disclosure, reviewer_notes)
    VALUES (${req.user.id}, ${p.title}, ${p.description}, ${p.demo_url}, ${p.code_url},
            ${p.image_url}, ${p.shared}, ${p.names}, ${p.ai_disclosure}, ${p.reviewer_notes})
    RETURNING *`
  res.status(201).json(project)
})

app.put('/api/projects/:id', async (req, res) => {
  const p = readProject(req.body)
  if (!p) return res.status(400).json({ error: 'Check your fields' })
  if (!await canSubmit(req.user.hc_id)) return res.status(403).json({ error: 'Not eligible' })
  const [project] = await sql`
    UPDATE projects SET title = ${p.title}, description = ${p.description},
      demo_url = ${p.demo_url}, code_url = ${p.code_url}, image_url = ${p.image_url},
      shared = ${p.shared}, hackatime_projects = ${p.names},
      ai_disclosure = ${p.ai_disclosure}, reviewer_notes = ${p.reviewer_notes}
    WHERE id = ${Number(req.params.id)} AND user_id = ${req.user.id}
    RETURNING *`
  if (!project) return res.status(404).json({ error: 'Not found' })
  res.json(project)
})

app.patch('/api/projects/:id', async (req, res) => {
  const [project] = await sql`
    UPDATE projects SET shared = ${req.body?.shared === true} AND demo_url <> ''
    WHERE id = ${Number(req.params.id)} AND user_id = ${req.user.id}
    RETURNING *`
  if (!project) return res.status(404).json({ error: 'Not found' })
  res.json(project)
})

app.get('/api/community', async (req, res) => {
  res.json(await sql`
    SELECT projects.id, title, description, demo_url, code_url, image_url,
           split_part(users.name, ' ', 1) AS author,
           users.username
    FROM projects JOIN users ON users.id = projects.user_id
    WHERE shared AND demo_url <> ''
      AND EXISTS (SELECT 1 FROM ships WHERE project_id = projects.id)
    ORDER BY projects.created_at DESC`)
})

const HT = 'https://hackatime.hackclub.com'

app.get('/auth/hackatime/login', async (req, res) => {
  if (!await sessionUser(req)) return res.status(401).send('Sign in first')
  const state = crypto.randomUUID()
  res.cookie('ht_state', state, { httpOnly: true, secure: true, sameSite: 'lax' })
  res.redirect(`${HT}/oauth/authorize?${new URLSearchParams({
    client_id: process.env.HACKATIME_CLIENT_ID,
    redirect_uri: process.env.HACKATIME_REDIRECT_URI,
    response_type: 'code', scope: 'profile read', state,
  })}`)
})

app.get('/auth/hackatime/callback', async (req, res) => {
  const user = await sessionUser(req)
  const { code, state } = req.query
  if (!user || !code || !state || state !== req.cookies.ht_state) {
    return res.status(400).send('Could not connect, try again')
  }
  res.clearCookie('ht_state')
  const r = await fetch(`${HT}/oauth/token`, {
    method: 'POST',
    body: new URLSearchParams({
      client_id: process.env.HACKATIME_CLIENT_ID,
      client_secret: process.env.HACKATIME_SECRET,
      redirect_uri: process.env.HACKATIME_REDIRECT_URI,
      code, grant_type: 'authorization_code',
    }),
  })
  if (!r.ok) return res.status(502).send('Hackatime token failed')
  const { access_token } = await r.json()
  await sql`UPDATE users SET hackatime_token = ${access_token} WHERE id = ${user.id}`
  res.redirect(`${process.env.FRONTEND_URL}#projects`)
})

app.get('/api/hackatime', async (req, res) => {
  const [row] = await sql`SELECT hackatime_token FROM users WHERE id = ${req.user.id}`
  if (!row.hackatime_token) return res.json({ connected: false, projects: [] })
  const query = new URLSearchParams({ start: process.env.HACKATIME_START })
  const r = await fetch(`${HT}/api/v1/authenticated/projects?${query}`, {
    headers: { Authorization: `Bearer ${row.hackatime_token}` },
  })
  if (!r.ok) return res.json({ connected: false, projects: [] })
  const { projects } = await r.json()
  res.json({ connected: true, projects })
})

storeRoutes(app, sql)
orderRoutes(app, sql)
adminRoutes(app, sql)
shipRoutes(app, sql, canSubmit)
// On Orchard this server also serves the built site
if (process.env.SERVE_DIST) {
  app.use(express.static('dist', { extensions: ['html'] }))
}

app.listen(3000, () => console.log('http://localhost:3000/auth/login'))