import { useEffect, useState } from 'react'
import Bar from './Bar'
import Home from './Home'
import Projects from './Projects'
import Community from './Community'
import Prizes from './Prizes'
import Orders from './Orders'
import MyOrders from './MyOrders'
import Users from './Users'

import { DoodleLayerRandomly } from '../Components';
import { astronaut_gravity, axolotl, bullet_star, dead_fish, dino_nuggie, duck, enjoying_gravity, fat_seal, meteor, orph_bake1, orph_scared, silly_cat, snake_revolver, vampire, vampire_f } from '../../assets/assets';

export const API = import.meta.env.VITE_API_URL ?? '';
export const LOGIN_HREF = `${API}/auth/login`;
export const LOGOUT_HREF = `${API}/auth/logout`;

// Fetch once per page load and share the result between components
const cache = new Map();
function getOnce(path, fallback) {
  if (!cache.has(path)) {
    cache.set(path, fetch(`${API}${path}`)
      .then((res) => res.ok ? res.json() : Promise.reject())
      .catch(() => { cache.delete(path); return fallback; }));
  }
  return cache.get(path);
}

export function GetUser() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    getOnce('/auth/me', { user: null }).then((data) => setUser(data.user));
  }, []);

  return [user, setUser];
}

export function GetAddress(){
  const [user, setUser] = GetUser();
  const address = user?.address;
  return address ? [address.line_1, address.line_2, address.city, address.state, address.postal_code, address.country].filter(Boolean).join(', ') : 'not provided';
}

export function GetHackatime() {
  const [hackatime, setHackatime] = useState({ connected: false, projects: [] });

  useEffect(() => {
    getOnce('/api/hackatime', { connected: false, projects: [] }).then(setHackatime);
  }, []);

  return [hackatime, setHackatime];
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
      <Bar page={page} user={user} />
      <main className="content">
        {/*<DoodleLayerRandomly items={[
          astronaut_gravity, enjoying_gravity, orph_scared, orph_bake1, dino_nuggie, silly_cat, bullet_star, dead_fish, fat_seal, snake_revolver, meteor, duck, axolotl, vampire, vampire_f
        ]}/>*/}
        { page === '#home' && <Home/> }
        { page === '#projects' && <Projects></Projects> }
        { page === '#community' && <Community></Community> }
        { page === '#prizes' && <Prizes></Prizes> }
        { page === '#orders' && <Orders/> }
        { page === '#my-orders' && <MyOrders/> }
        { page === '#users' && <Users/> }
      </main>
    </div>
  );
}