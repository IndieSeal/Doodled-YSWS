import { useEffect, useState } from 'react'
import Bar from './Bar'

export const API = import.meta.env.VITE_API_URL;
export const LOGIN_HREF = `${API}/auth/login`;
export const LOGOUT_HREF = `${API}/auth/logout`;

export function GetUser() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    fetch(`${API}/auth/me`)
      .then((res) => res.json())
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
  }, []);

  return [user, setUser];
}

export default function Account() {
  const [user, setUser] = GetUser();

  async function logout() {
    const res = await fetch(LOGOUT_HREF, { method: 'POST' })
    if (res.ok) setUser(null)
  }

  useEffect(() => {
    if (user === null) window.location.replace(import.meta.env.BASE_URL);
  }, [user]);
  if (!user) return null;

  return (
    <>
      <Bar/>
      <div>
        <p>
          {user.avatar && <img src={user.avatar} width="64" height="64" />}
          Hi, {user.name}!
        </p>
        <button onClick={logout}>Log out</button>
      </div>
    </>
  );
}