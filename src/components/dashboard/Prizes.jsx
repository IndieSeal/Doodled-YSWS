import { useEffect, useState, useRef } from 'react';
import { API } from './Account';
import { ImageDrop } from '../Components';
import '../../css/dashboard/Projects.css';
import '../../css/dashboard/Prizes.css';
import '../../css/Hero.css';
import '../../css/Animation.css';
import { logo_black, doobloon, ink_waves } from '../../assets/assets';

const field = 'rounded p-2 text-black w-full';

function StoreCard({ item, doobloons, onBuy, onEdit, onDelete }) {
  const missing = item.price - doobloons;
  return (
    <div className='prize sketchy-border flex flex-col' style={{ '--sketch-z': 5 }}>
      <img src={item.image_url || logo_black} alt="" />
      <div className='p-3 flex flex-col flex-1 gap-2'>
        <div className='flex justify-between gap-4 items-center'>
          <b>{item.name}</b>
        </div>
        <p className='line-clamp-5 flex-1'>{item.description}</p>
        
      </div>

      <div className='h-[2.5em] overflow-hidden -mb-[0.5em]'>
        <div className='ink-drip rev' style={{ '--ink-path': `url(${ink_waves})` }} />
      </div>

      <div className='hero-color text-white -mt-px p-3 flex flex-col gap-2 rounded-b-[32px]'>
        <div className='flex flex-row justify-between'>
          { item.item_url ? <a href={item.item_url} target='_blank' rel='noreferrer' className='sketchy-underline s'>See item </a> : <span/> }
          <div className='flex flex-row'>
              {/* Make the 50 and 55 be get from the .env file */}
              <b className='text-xs-fluid self-end pr-1'>{parseFloat((item.price/55).toFixed(1))}-{parseFloat((item.price/50).toFixed(1))} h</b>
              <b>{item.price}</b>
              <img className='doobloon' src={doobloon}/>
          </div>
        </div>
        <button type='button' disabled={missing > 0} onClick={() => onBuy(item)}
          className={`text-white sketchy-border ${field} disabled:opacity-50`} style={{ '--sketch-color': 'white'}}>
          {missing > 0 ? `Need ${missing} more` : 'Buy'}
        </button>
        {onEdit && (
          <div className='flex justify-center gap-6'>
            <button type='button' onClick={() => onEdit(item)}>Edit</button>
            <button type='button' onClick={() => onDelete(item)}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
}

function ItemForm({ item, categories, onSave, onClose }) {
  const [image, setImage] = useState(item.image_url || '');
  const [price, setPrice] = useState(item.price ?? 0);

  function setPriceValue(e){
    setPrice(e.target.value)
  }

  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onSave({ ...Object.fromEntries(data), image_url: image, categories: data.getAll('category') });
  }

  return (
    <form onSubmit={submit} className='new-project'>
      <div className='new-project sketchy-border flex flex-col gap-2' style={{ '--sketch-radius': '64px' }}>
        <ImageDrop value={image} onChange={setImage} />
        <div className='sketchy-border bg-white'>
          <input name="name" defaultValue={item.name} placeholder="Name" required className={field} />
        </div>
        <div className='sketchy-border bg-white'>
          <textarea name="description" defaultValue={item.description} placeholder="Description" required className={field} />
        </div>
        <div className='flex flex-col gap-2 md:flex-row w-full items-center'>
          <div className='sketchy-border bg-white flex-1'>
            <input onChange={setPriceValue} name="price" type="number" min="1" step="1" defaultValue={item.price} placeholder="Doobloons price" required className={field} />
          </div>
          <p>Approx. ${Number(price)/10}</p>
        </div>
        
        <div className='sketchy-border bg-white'>
          <input name="item_url" type="url" defaultValue={item.item_url} placeholder="Item link (optional)" className={field} />
        </div>
        <div className='flex flex-wrap gap-4'>
          {categories.map((c) => (
            <label key={c.id}>
              <input type="checkbox" name="category" value={c.id}
                defaultChecked={item.categories?.includes(c.id)} /> {c.name}
            </label>
          ))}
        </div>
        <div className='flex flex-col mt-4 gap-2 md:flex-row w-full'>
          <button type='button' onClick={onClose} className={`sketchy-border opposite flex-1 ${field}`}>Cancel</button>
          <button type='submit' className={`sketchy-border opposite flex-1 ${field}`}>{item.id ? 'Update' : 'Create'}</button>
        </div>
      </div>
    </form>
  );
}

function Prizes() {
  const [store, setStore] = useState(null);
  const [editing, setEditing] = useState(null);
  const [category, setCategory] = useState(null);
  const [message, setMessage] = useState('');
  const [buying, setBuying] = useState(false);

  function load() {
    return fetch(`${API}/api/store`)
      .then((res) => res.ok ? res.json() : Promise.reject())
      .then(setStore)
      .catch(() => setMessage('Could not load the store'));
  }
  useEffect(() => { load(); }, []);

  async function send(path, method, body) {
    const res = await fetch(`${API}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    setMessage(res.ok ? '' : data.error || 'Something went wrong');
    return res.ok;
  }

  async function buy(item) {
    if (buying || !window.confirm(`Buy ${item.name} for ${item.price} Doobloons?`)) return;
    setBuying(true);
    const ok = await send(`/api/store/${item.id}/buy`, 'POST');
    await load();
    if (ok) setMessage(`Ordered ${item.name}!`);
    setBuying(false);
  }

  async function save(values) {
    const ok = await send(editing.id ? `/api/store/${editing.id}` : '/api/store',
      editing.id ? 'PUT' : 'POST', values);
    if (!ok) return;
    setEditing(null);
    load();
  }

  async function remove(item) {
    if (!window.confirm(`Delete ${item.name} from the shop?`)) return;
    if (await send(`/api/store/${item.id}`, 'DELETE')) load();
  }

  async function removeCategory() {
    const current = store.categories.find((c) => c.id === category);
    if (!window.confirm(`Delete the category ${current.name}? Its items stay in the shop.`)) return;
    if (await send(`/api/categories/${category}`, 'DELETE')) {
      setCategory(null);
      load();
    }
  }

  async function addCategory() {
    const name = window.prompt('New category name')?.trim();
    if (name && await send('/api/categories', 'POST', { name })) load();
  }

  if (!store) return (
    <div className='flex w-full h-full justify-center items-center'>
    <div className='star-background title-fluid'>
      <p>{message || 'Loading…'}</p>
    </div>
    </div>
);

  const shown = store.items.filter((i) => !category || i.categories.includes(category));
  function shownCount(cat){
    let shown = store.items.filter((i) => !cat || i.categories.includes(cat));
    return shown.length;
  }

  return (
    <div className='flex flex-col gap-4 max-md:items-center text-fluid'>
      <div className='flex flex-row w-full justify-between -mb-[64px]'>
        <h1 className='title-fluid'>Shop</h1>
        <div className='flex flex-row gap-1 sketchy-border padded x items-center' style={{ '--sketch-bg': 'var(--white)' }}>
          <p className='title-fluid'>{store.doobloons}</p>
          <img className='doobloon xl' src={doobloon}/>
        </div>
      </div>

      <div className='flex w-full justify-start flex-wrap gap-8'>
        <a href='#my-orders' className='sketchy-underline s w-fit'>My orders</a>
        {store.isAdmin && <a href='#orders' className='sketchy-underline s w-fit'>Manage orders</a>}
        {store.isAdmin && <a href='#users' className='sketchy-underline s w-fit'>Manage users</a>}
      </div>

      {message && <p role='status'>{message}</p>}

      {/* Draw Categories */}
      <div className='flex flex-wrap gap-4'>
        {[{ id: null, name: 'All' }, ...store.categories].map((c) => ((store.isAdmin || shownCount(c.id) != 0) &&
          <button key={c.id ?? 'all'} type='button' onClick={() => setCategory(c.id)}
            className={category === c.id ? 'sketchy-underline s' : ''}>{c.name}</button>
        ))}
        {store.isAdmin && <button type='button' onClick={addCategory}>+ Category</button>}
        {store.isAdmin && category && <button type='button' onClick={removeCategory}>Delete category</button>}
      </div>

      {editing && <ItemForm key={editing.id ?? 'new'} item={editing} categories={store.categories}
        onSave={save} onClose={() => setEditing(null)} />}

      {/* Draw store items */}
      <div className='flex flex-wrap gap-4 max-md:justify-center'>
        {store.isAdmin && (
          <div onClick={() => setEditing({})} className='project flex sketchy-border justify-center items-center' style={{ '--sketch-z': 5 }}>
            <h1 className='title-fluid'>Create new</h1>
          </div>
        )}
        {shown.map((i) => (
          <StoreCard key={i.id} item={i} doobloons={store.doobloons} onBuy={buy}
            onEdit={store.isAdmin ? setEditing : null} onDelete={remove} />
        ))}
      </div>
    </div>
  );
}

export default Prizes