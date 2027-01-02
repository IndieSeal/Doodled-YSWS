import { OPEN, sendToAriWithdraw } from './ships.mjs'

// Admin user management. Everything here is private, so check admin first
export function adminRoutes(app, sql) {
  async function adminOnly(req, res, next) {
    const [row] = await sql`SELECT is_admin FROM users WHERE id = ${req.user.id}`
    if (!row?.is_admin) return res.status(403).json({ error: 'Admins only' })
    res.set('Cache-Control', 'no-store')
    next()
  }

  app.get('/api/admin/users', adminOnly, async (req, res) => {
    res.json(await sql`SELECT id, name, username, email, slack_id, doobloons, is_admin
      FROM users ORDER BY name`)
  })

  app.get('/api/admin/users/:id', adminOnly, async (req, res) => {
    const id = Number(req.params.id) || 0
    const log = await sql`SELECT id, amount, balance, reason, created_at FROM doobloon_log
      WHERE user_id = ${id} ORDER BY id DESC`
    const ships = await sql`SELECT ships.id, projects.title, ships.status, ships.paid
      FROM ships JOIN projects ON projects.id = ships.project_id
      WHERE ships.user_id = ${id} ORDER BY ships.id DESC`
    const orders = await sql`SELECT id, item_name, price, status FROM orders
      WHERE user_id = ${id} ORDER BY id DESC`
    res.json({ ships, orders, log })
  })

  app.post('/api/admin/users/:id/doobloons', adminOnly, async (req, res) => {
    const amount = Number(req.body?.amount)
    if (!Number.isInteger(amount) || !amount || Math.abs(amount) > 1_000_000) {
      return res.status(400).json({ error: 'Use a whole number, like 50 or -50' })
    }
    const reason = String(req.body?.reason ?? '').trim().slice(0, 200)
    const user = await sql.begin(async (tx) => {
      await tx`SELECT set_config('doodled.reason', ${`Admin: ${reason || 'no reason given'}`}, true),
        set_config('doodled.admin', ${String(req.user.id)}, true)`
      const [row] = await tx`UPDATE users SET doobloons = doobloons + ${amount}
        WHERE id = ${Number(req.params.id) || 0} AND doobloons + ${amount} >= 0 RETURNING id`
      return row
    })
    if (!user) return res.status(400).json({ error: 'That would leave them below zero' })
    res.json({ ok: true })
  })

  // Only admins can pull a project out of review
  app.post('/api/admin/ships/:id/withdraw', adminOnly, async (req, res) => {
    const [ship] = await sql`SELECT id, project_id FROM ships
      WHERE id = ${Number(req.params.id) || 0} AND status = ANY(${OPEN})`
    if (!ship) return res.status(409).json({ error: 'That ship is not in review' })
    const sent = await sendToAriWithdraw(ship.project_id)
    if (!sent.ok) {
      console.error('Ari refused a withdrawal:', sent.status, sent.data)
      return res.status(502).json({ error: 'Could not withdraw. It may already have been reviewed' })
    }
    await sql`UPDATE ships SET status = 'withdrawn' WHERE id = ${ship.id} AND status = ANY(${OPEN})`
    res.json({ ok: true })
  })
}
