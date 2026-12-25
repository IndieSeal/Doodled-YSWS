import express from 'express'
import cookieParser from 'cookie-parser'
import crypto from 'node:crypto'

import { neon } from '@neondatabase/serverless'

const sql = neon(process.env.DATABASE_URL)
const hash = (t) => crypto.createHash('sha256').update(t).digest('hex')

const app = express()
app.use(cookieParser())

const HC = 'https://auth.hackclub.com'
const REDIRECT = process.env.REDIRECT_URI
const { CLIENT_ID, CLIENT_SECRET } = process.env

async function getAvatar(slackId) {
  if (!slackId) return null
  try {
    const res = await fetch(`https://cachet.dunkirk.sh/users/${slackId}`,
      { signal: AbortSignal.timeout(5000) })
    if (res.status !== 200) return null
    const data = await res.json()
    return data.imageUrl ?? null
  } catch {
    return null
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
    scope: 'openid email name slack_id verification_status',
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
  const [user] = await sql`
    INSERT INTO users (hc_id, name, email, slack_id, verification_status)
    VALUES (${identity.id}, ${name}, ${identity.primary_email},
            ${identity.slack_id}, ${identity.verification_status})
    ON CONFLICT (hc_id) DO UPDATE SET
      name = EXCLUDED.name,
      email = EXCLUDED.email,
      slack_id = EXCLUDED.slack_id,
      verification_status = EXCLUDED.verification_status
    RETURNING id
  `

  const token = crypto.randomBytes(32).toString('hex')
  await sql`
    INSERT INTO sessions (token_hash, user_id, expires_at)
    VALUES (${hash(token)}, ${user.id}, now() + interval '7 days')
  `
  res.cookie('session', token, {
    httpOnly: true, secure: true, sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })
  res.redirect(process.env.FRONTEND_URL)
})

app.get('/auth/me', async (req, res) => {
  const token = req.cookies.session
  if (!token) return res.json({ user: null })

  const [user] = await sql`
    SELECT users.name, users.slack_id FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE token_hash = ${hash(token)} AND expires_at > now()
  `
  if (!user) return res.json({ user: null })
  const avatar = await getAvatar(user.slack_id)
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

app.listen(3000, () => console.log('http://localhost:3000/auth/login'))