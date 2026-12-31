import { useEffect, useState } from 'react';
import { API } from './Account';

const STATUSES = ['all', 'pending', 'fulfilled', 'refunded'];

function formatAddress(a) {
  if (!a) return 'not provided';
  return [[a.first_name, a.last_name].filter(Boolean).join(' '), a.line_1, a.line_2,
    a.city, a.state, a.postal_code, a.country].filter(Boolean).join(', ');
}

export default function Orders() {
  const [orders, setOrders] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('pending');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    const res = await fetch(`${API}/api/orders`);
    if (!res.ok) return setMessage(res.status === 403 ? 'Admins only' : 'Could not load orders');
    setOrders(await res.json());
  }
  useEffect(() => { load(); }, []);

  async function act(order, action) {
    const question = action === 'refund'
      ? `Refund ${order.price} Doobloons to ${order.name}?`
      : `Mark ${order.item_name} for ${order.name} as fulfilled?`;
    if (busy || !window.confirm(question)) return;
    setBusy(true);
    const res = await fetch(`${API}/api/orders/${order.id}/${action}`, { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    setMessage(res.ok ? '' : data.error || 'Something went wrong');
    await load();
    setBusy(false);
  }

  if (!orders) return <p>{message || 'Loading…'}</p>;

  const term = search.trim().toLowerCase();
  const shown = orders.filter((o) => (status === 'all' || o.status === status) &&
    [o.name, o.username, o.email, o.slack_id].some((v) => v?.toLowerCase().includes(term)));

  return (
    <div className='flex flex-col gap-4'>
      <h1 className='title-fluid'>Orders</h1>
      <a href='#prizes' className='sketchy-underline s w-fit'>Back to shop</a>

      <div className='sketchy-border bg-white md:max-w-[50%]'>
        <input type='search' value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder='Search name, username, email or Slack ID' className='rounded p-2 text-black w-full' />
      </div>

      <div className='flex flex-wrap gap-4'>
        {STATUSES.map((s) => (
          <button key={s} type='button' onClick={() => setStatus(s)}
            className={status === s ? 'sketchy-underline s' : ''}>{s}</button>
        ))}
      </div>

      {message && <p role='status'>{message}</p>}
      {shown.length === 0 && <p>No orders found.</p>}

      {shown.map((o) => (
        <div key={o.id} className='sketchy-border padded bg-white flex flex-col wrap-anywhere'>
          <b>#{o.id} · {o.item_name} · {o.price} Doobloons · {o.status}</b>
          <p>Ordered: {new Date(o.created_at).toLocaleString()}</p>
          {o.item_url && <a href={o.item_url} target='_blank' rel='noreferrer' className='sketchy-underline s w-fit'>Item link</a>}
          <p>Name: {o.name} {o.username && `(${o.username})`}</p>
          <p>Email: {o.email}</p>
          <p>Slack ID: {o.slack_id ?? 'not provided'}</p>
          <p>Birthday: {o.birthday ?? 'not provided'}</p>
          <p>Address: {formatAddress(o.address)}</p>
          <p>Phone: {o.address?.phone_number ?? 'not provided'}</p>

          <div className='flex gap-4 mt-2'>
            {o.status === 'pending' && (
              <button type='button' disabled={busy} onClick={() => act(o, 'fulfill')} className='sketchy-border padded'>Fulfilled</button>
            )}
            {o.status !== 'refunded' && (
              <button type='button' disabled={busy} onClick={() => act(o, 'refund')} className='sketchy-border padded'>Refund</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
