// Admin order routes. They sit under /api, so req.user is already set
export function orderRoutes(app, sql) {
  // Every route here returns or changes private data, so check admin first
  async function adminOnly(req, res, next) {
    const [row] = await sql`SELECT is_admin FROM users WHERE id = ${req.user.id}`
    if (!row?.is_admin) return res.status(403).json({ error: 'Admins only' })
    next()
  }

  app.get('/api/my-orders', async (req, res) => {
    res.set('Cache-Control', 'no-store')
    res.json(await sql`SELECT id, item_name, price, status, created_at FROM orders
      WHERE user_id = ${req.user.id} ORDER BY created_at DESC`)
  })

  app.get('/api/orders', adminOnly, async (req, res) => {
    res.set('Cache-Control', 'no-store')
    res.json(await sql`
      SELECT orders.id, orders.item_name, orders.price, orders.status, orders.created_at,
             items.item_url, users.name, users.username, users.email, users.slack_id,
             users.birthday::text AS birthday, users.address
      FROM orders
      JOIN users ON users.id = orders.user_id
      LEFT JOIN items ON items.id = orders.item_id
      ORDER BY orders.created_at DESC`)
  })

  app.post('/api/orders/:id/fulfill', adminOnly, async (req, res) => {
    const [order] = await sql`UPDATE orders SET status = 'fulfilled', updated_at = now()
      WHERE id = ${Number(req.params.id) || 0} AND status = 'pending' RETURNING id`
    if (!order) return res.status(409).json({ error: 'That order is not pending' })
    res.json({ ok: true })
  })

  app.post('/api/orders/:id/refund', adminOnly, async (req, res) => {
    const done = await sql.begin(async (tx) => {
      // Changing the status first means an order can only be refunded once
      const [order] = await tx`UPDATE orders SET status = 'refunded', updated_at = now()
        WHERE id = ${Number(req.params.id) || 0} AND status <> 'refunded'
        RETURNING user_id, price, item_name`
      if (!order) return false
      await tx`SELECT set_config('doodled.reason', ${`Refund: ${order.item_name}`}, true),
        set_config('doodled.admin', ${String(req.user.id)}, true)`
      await tx`UPDATE users SET doobloons = doobloons + ${order.price} WHERE id = ${order.user_id}`
      return true
    })
    if (!done) return res.status(409).json({ error: 'Already refunded or not found' })
    res.json({ ok: true })
  })
}
