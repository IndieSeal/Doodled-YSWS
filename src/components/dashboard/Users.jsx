import { useEffect, useState } from 'react';
import { API } from './Account';

export default function Users() {
  const [users, setUsers] = useState(null);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(null); // { id, ships, orders, log }
  const [message, setMessage] = useState('');

  async function load() {
    const res = await fetch(`${API}/api/admin/users`);
    if (!res.ok) return setMessage(res.status === 403 ? 'Admins only' : 'Could not load users');
    setUsers(await res.json());
  }
  useEffect(() => { load(); }, []);

  async function show(id) {
    if (open?.id === id) return setOpen(null);
    await refresh(id);
  }

  async function refresh(id) {
    const res = await fetch(`${API}/api/admin/users/${id}`);
    if (res.ok) setOpen({ id, ...await res.json() });
  }

  async function send(path, body) {
    const res = await fetch(`${API}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    setMessage(res.ok ? '' : data.error || 'Something went wrong');
    await load();
    if (open) await refresh(open.id);
  }

  function withdraw(ship) {
    if (window.confirm(`Withdraw ${ship.title} from review?`)) send(`/api/admin/ships/${ship.id}/withdraw`, {});
  }

  function adjust(user) {
    const amount = window.prompt(`Add or remove Doobloons for ${user.name} (like 50 or -50)`);
    if (!amount) return;
    const reason = window.prompt('Reason (saved in the history)');
    if (reason === null) return;
    send(`/api/admin/users/${user.id}/doobloons`, { amount: Number(amount), reason });
  }

  if (!users) return <p>{message || 'Loading…'}</p>;

  const term = search.trim().toLowerCase();
  const shown = users.filter((u) =>
    [u.name, u.username, u.email, u.slack_id].some((v) => v?.toLowerCase().includes(term)));

  return (
    <div className='flex flex-col gap-4 text-fluid'>
      <h1 className='title-fluid'>Users</h1>
      <a href='#prizes' className='sketchy-underline s w-fit'>Back to shop</a>
      <div className='sketchy-border bg-white md:max-w-[50%]'>
        <input type='search' value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder='Search name, username, email or Slack ID' className='rounded p-2 text-black w-full' />
      </div>
      {message && <p role='status'>{message}</p>}
      {shown.length === 0 && <p>No users found.</p>}

      {shown.map((u) => (
        <div key={u.id} className='sketchy-border padded bg-white flex flex-col gap-1 wrap-anywhere'>
          <b>{u.name} {u.username && `(${u.username})`} {u.is_admin && '· admin'}</b>
          <p>{u.email} · {u.slack_id ?? 'no Slack ID'}</p>
          <p>{u.doobloons} Doobloons</p>
          <div className='flex flex-wrap gap-4'>
            <button type='button' onClick={() => show(u.id)} className='sketchy-underline s'>
              {open?.id === u.id ? 'Hide activity' : 'Show activity'}
            </button>
            <button type='button' onClick={() => adjust(u)} className='sketchy-underline s'>Edit Doobloons</button>
          </div>
          {open?.id === u.id && (
            <div className='pl-4'>
              <b>Ships</b>
              {open.ships.length === 0 && <p>None</p>}
              {open.ships.map((s) => (
                <p key={s.id}>{s.title} · {s.status} · +{s.paid}{' '}
                  {['pending', 'requeued'].includes(s.status) && (
                    <button type='button' onClick={() => withdraw(s)} className='sketchy-underline s'>Withdraw</button>
                  )}
                </p>
              ))}
              <b>Orders</b>
              {open.orders.length === 0 && <p>None</p>}
              {open.orders.map((o) => <p key={o.id}>{o.item_name} · {o.price} · {o.status}</p>)}
              <b>Doobloon history</b>
              {open.log.length === 0 && <p>None</p>}
              {open.log.map((l) => (
                <p key={l.id}>{new Date(l.created_at).toLocaleDateString()} · {l.amount > 0 && '+'}{l.amount} → {l.balance} · {l.reason}</p>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
