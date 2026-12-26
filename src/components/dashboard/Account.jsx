import { useEffect, useState } from 'react'
import Bar from './Bar'
import Home from './Home'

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

  const [page, setPage] = useState(window.location.hash || '#home');

  useEffect(() => {
    const update = () => setPage(window.location.hash || '#home');
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  if (!user) return null;

  return (
    <div className="dashboard">
      <Bar user={user} />
      <main className="content">
        {page === '#home' && <Home/>}
        {page === '#projects' && <h1>My projects</h1>}
        {page === '#community' && <h1>Community</h1>}
        {page === '#prizes' && <h1>Prizes</h1>}
        {page === '#account' && <button onClick={logout}>Log out</button>}
      </main>
    </div>
  );
}