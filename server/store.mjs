// Store routes. They sit under /api, so req.user is already set
const isLink = (s) => typeof s === 'string' && /^https?:\/\//.test(s)

function readItem(body = {}) {
  const { name, description, image_url, item_url, price, categories } = body
  const cost = Number(price)
  if (!name?.trim() || !description?.trim() || (item_url && !isLink(item_url)) ||
      (image_url && !isLink(image_url)) ||
      !Number.isInteger(cost) || cost <= 0 || cost > 1_000_000) return null
  return { name, description, item_url: item_url || null, image_url: image_url || null, price: cost,
    categories: Array.isArray(categories) ? categories.map(Number).filter(Number.isInteger) : [] }
}

export function storeRoutes(app, sql) {
  async function isAdmin(userId) {
    const [row] = await sql`SELECT is_admin FROM users WHERE id = ${userId}`
    return row.is_admin
  }

  app.get('/api/store', async (req, res) => {
    const [me] = await sql`SELECT doobloons, is_admin FROM users WHERE id = ${req.user.id}`
    const categories = await sql`SELECT id, name FROM categories ORDER BY name`
    const items = await sql`
      SELECT items.*, COALESCE(array_agg(ic.category_id)
        FILTER (WHERE ic.category_id IS NOT NULL), '{}') AS categories
      FROM items LEFT JOIN item_categories ic ON ic.item_id = items.id
      GROUP BY items.id ORDER BY items.price`
    res.json({ items, categories, doobloons: me.doobloons, isAdmin: me.is_admin })
  })

  async function save(req, res) {
    if (!await isAdmin(req.user.id)) return res.status(403).json({ error: 'Admins only' })
    const i = readItem(req.body)
    if (!i) return res.status(400).json({ error: 'Check your fields' })

    const id = await sql.begin(async (tx) => {
      const [item] = req.params.id
        ? await tx`UPDATE items SET name = ${i.name}, description = ${i.description},
            image_url = ${i.image_url}, item_url = ${i.item_url}, price = ${i.price}
            WHERE id = ${Number(req.params.id) || 0} RETURNING id`
        : await tx`INSERT INTO items (name, description, image_url, item_url, price)
            VALUES (${i.name}, ${i.description}, ${i.image_url}, ${i.item_url}, ${i.price})
            RETURNING id`
      if (!item) return null
      await tx`DELETE FROM item_categories WHERE item_id = ${item.id}`
      await tx`INSERT INTO item_categories (item_id, category_id)
        SELECT ${item.id}, id FROM categories WHERE id = ANY(${i.categories}::int[])`
      return item.id
    })
    if (!id) return res.status(404).json({ error: 'Not found' })
    res.json({ id })
  }

  app.post('/api/store', save)
  app.put('/api/store/:id', save)

  app.post('/api/categories', async (req, res) => {
    if (!await isAdmin(req.user.id)) return res.status(403).json({ error: 'Admins only' })
    const name = String(req.body?.name ?? '').trim()
    if (!name || name.length > 40) return res.status(400).json({ error: 'Use 1 to 40 characters' })
    const [row] = await sql`INSERT INTO categories (name) VALUES (${name})
      ON CONFLICT (name) DO NOTHING RETURNING id`
    if (!row) return res.status(409).json({ error: 'That category already exists' })
    res.status(201).json(row)
  })

  app.delete('/api/store/:id', async (req, res) => {
    if (!await isAdmin(req.user.id)) return res.status(403).json({ error: 'Admins only' })
    const id = Number(req.params.id) || 0
    // Waiting orders still need the item's link to be fulfilled
    const [waiting] = await sql`SELECT id FROM orders WHERE item_id = ${id} AND status = 'pending' LIMIT 1`
    if (waiting) return res.status(409).json({ error: 'Fulfill or refund its pending orders first' })
    await sql`DELETE FROM items WHERE id = ${id}`
    res.json({ ok: true })
  })

  // Items in the category stay, they just lose the label
  app.delete('/api/categories/:id', async (req, res) => {
    if (!await isAdmin(req.user.id)) return res.status(403).json({ error: 'Admins only' })
    await sql`DELETE FROM categories WHERE id = ${Number(req.params.id) || 0}`
    res.json({ ok: true })
  })

  app.post('/api/store/:id/buy', async (req, res) => {
    // The price comes from the database, never from the browser
    const [item] = await sql`SELECT id, name, price FROM items WHERE id = ${Number(req.params.id) || 0}`
    if (!item) return res.status(404).json({ error: 'Item not found' })

    const left = await sql.begin(async (tx) => {
      await tx`SELECT set_config('doodled.reason', ${`Bought ${item.name}`}, true)`
      // Check and subtract in one step, so double clicks can't overspend
      const [user] = await tx`UPDATE users SET doobloons = doobloons - ${item.price}
        WHERE id = ${req.user.id} AND doobloons >= ${item.price} RETURNING doobloons`
      if (!user) return null
      await tx`INSERT INTO orders (user_id, item_id, item_name, price)
        VALUES (${req.user.id}, ${item.id}, ${item.name}, ${item.price})`
      return user.doobloons
    })
    if (left === null) return res.status(400).json({ error: 'Not enough Doobloons' })
    res.json({ doobloons: left })
  })
}
