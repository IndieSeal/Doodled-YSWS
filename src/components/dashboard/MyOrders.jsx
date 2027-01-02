import { useEffect, useState } from 'react';
import { API } from './Account';

const STATUS = { pending: 'Waiting to be sent', fulfilled: 'Fulfilled', refunded: 'Refunded' };

export default function MyOrders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API}/api/my-orders`)
      .then((res) => res.ok ? res.json() : Promise.reject())
      .then(setOrders)
      .catch(() => setError('Could not load your orders'));
  }, []);

  return (
    <div className='flex flex-col gap-4 text-fluid'>
      <h1 className='title-fluid'>My orders</h1>
      <a href='#prizes' className='sketchy-underline s w-fit'>Back to shop</a>
      {!orders && <p>{error || 'Loading…'}</p>}
      {orders?.length === 0 && <p>You haven't ordered anything yet.</p>}
      {orders?.map((o) => (
        <div key={o.id} className='sketchy-border padded bg-white wrap-anywhere'>
          <b>{o.item_name}</b>
          <p>{STATUS[o.status] ?? o.status} · {o.price} Doobloons</p>
          <p className='text-gray-500'>{new Date(o.created_at).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}
