import { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_URL

export default function Account() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch(`${API}/auth/me`)
      .then((res) => res.json())
      .then((data) => setUser(data.user))
      .catch(console.error)
  }, [])

  async function logout() {
    const res = await fetch(`${API}/auth/logout`, { method: 'POST' })
    if (res.ok) setUser(null)
  }

  if (!user) return <a href={`${API}/auth/login`}>Sign in with Hack Club</a>
  return (
    <div>
      <p>
        {user.avatar && <img src={user.avatar} alt="" width="48" height="48" />}
        Hi, {user.name}!
      </p>
      <button onClick={logout}>Log out</button>
    </div>
  );
}