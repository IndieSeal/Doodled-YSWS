import { useEffect, useState } from 'react'
import { API, GetAddress, GetHackatime, GetUser, LOGOUT_HREF } from './Account';
import '../../css/FAQ.css'
import '../../css/Animation.css'

const RESULTS = { approved: 'was approved', changes: 'needs changes', rejected: 'was rejected' };

function Notifications() {
    const [items, setItems] = useState(null);

    useEffect(() => {
        fetch(`${API}/api/notifications`)
            .then((res) => res.ok ? res.json() : [])
            .then(setItems)
            .catch(() => setItems([]));
    }, []);

    if (!items) return null;
    return (
        <div className='flex flex-col gap-3 w-full wrap-anywhere max-h-70'>
            <b>Notifications</b>
            <div className='flex flex-col gap-3 overflow-y-auto p-2'>
                {items.length === 0 && <p>Nothing yet. Review results show up here.</p>}
                {items.map((n) => (
                    <details className='question sketchy-border' style={{ '--sketch-bg': 'var(--project)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
                        <summary><b>{n.title}</b> {RESULTS[n.status]}</summary>
                        <div key={n.id} className='pl-8'>
                            {n.status === 'approved' && (
                                <p>{(n.seconds / 3600).toFixed(1)} approved hours · +{n.paid} Doobloons</p>
                            )}
                            {n.note && <p><b>Reviewer:</b> {n.note}</p>}
                            {n.decided_at && <p className='text-gray-500'>{new Date(n.decided_at).toLocaleDateString()}</p>}
                        </div>
                    </details>
                ))}
            </div>
        </div>
    );
}

function Home() {
    const [user, setUser] = GetUser();
    const [hackatime, setHackatime] = GetHackatime();
    const [hidden, setHidden] = useState(true);
    const address = GetAddress();

    const joinChannels = async () => {
        const res = await fetch('/api/slack/invite', { method: 'POST' })
        if (!res.ok) console.error('Invite failed', res.status)
    }

    async function logout() {
        const res = await fetch(LOGOUT_HREF, { method: 'POST' })
        if (res.ok) setUser(null)
    }

    useEffect(() => {
        if (user === null) window.location.replace(import.meta.env.BASE_URL);
      }, [user]);

    if (!user) return null;
    return (
        <div className='flex flex-col w-full gap-8 text-fluid min-h-full'>
            <div className='flex flex-row items-center md:justify-between title-fluid w-full'>
                <div className='flex flex-row items-center gap-4'>
                    { user.avatar && (
                        <div className='sketchy-border flex shrink-0' style={{ '--sketch-inset' : '-4px', '--sketch-radius': '50%', '--sketch-z': 1 }}>
                            <img src={user.avatar} className='profile'/>
                        </div>
                    )}
                    <h1 className='min-w-0 wrap-anywhere'>Hi, {user.username}!</h1>
                </div>
                <button onClick={logout} className='max-md:hidden sketchy-white sketchy-border opposite padded'>Log out</button>
            </div>

            <div className='flex flex-col w-full gap-2'>
                <div className='flex flex-col md:flex-row w-full gap-2'>
                    <div className='flex flex-col sketchy-white sketchy-border padded flex-1'>
                        <b>Information</b>
                        <p>Name: {user.name}</p>
                        <p>Email: {user.email}</p>
                        <p>Status: {user.verification_status}</p>
                        
                        <div className='flex flex-row justify-between'>
                            <p>Hackatime: {hackatime.connected ? 'connected' : 'disconnected'}</p>
                            { !hackatime.connected && <a className='sketchy-underline s' href={`${API}/auth/hackatime/login`}>Connect Hackatime</a> }
                        </div>
                    </div>
                    <div className='sketchy-white sketchy-border padded flex flex-1'>
                        <Notifications/>
                    </div>
                </div>

                <div className='flex flex-col sketchy-white sketchy-border padded md:max-w-full'>
                    <div className='flex flex-row justify-between w-full'>
                        <b>Personal Information</b>
                        <button type='button' onClick={() => setHidden(!hidden)} className='sketchy-underline s'>
                            {hidden ? 'Show' : 'Hide'}
                        </button>
                    </div>
                    
                    <p>Birthday: {hidden ? 'YYYY-MM-DD' : (user.birthday ?? 'not provided')}</p>
                    <p className='wrap-anywhere'>
                        Address: {hidden ? 'Hidden' : address}
                    </p>

                    <p className='pt-4'>Manage email and address on: <a className='sketchy-underline s'>https://auth.hackclub.com/</a></p>
                </div>
            </div>
            

            <button onClick={logout} className='md:hidden sketchy-white sketchy-border padded'>Log out</button>

            <footer className='stick-bottom text-fluid'>
                <p>Join us on <a onClick={joinChannels} href='https://hackclub.enterprise.slack.com/archives/C0CEBC5EWD9' className='sketchy-underline s'>Slack</a>!</p>
            </footer>
        </div>
  );
}

export default Home