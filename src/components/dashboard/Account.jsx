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

  if (!user) return <a href={`${API}/auth/login`}>Sign in with Hack Club</a>
  return (
    <p>
      {user.avatar && <img src={user.avatar} alt="" width="48" height="48" />}
      Hi, {user.name}!
    </p>
  );
}