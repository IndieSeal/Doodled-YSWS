import { useEffect } from 'react'
import { API, GetHackatime, GetUser, LOGOUT_HREF } from './Account';

function Home() {
    const [user, setUser] = GetUser();
    const [hackatime, setHackatime] = GetHackatime();

    async function logout() {
        const res = await fetch(LOGOUT_HREF, { method: 'POST' })
        if (res.ok) setUser(null)
    }

    useEffect(() => {
        if (user === null) window.location.replace(import.meta.env.BASE_URL);
      }, [user]);

    if (!user) return null;
    return (
        <div className='flex flex-col w-full gap-8 text-fluid'>
            <div className='flex flex-row items-center md:justify-between title-fluid w-full'>
                <div className='flex flex-row items-center gap-4'>
                    { user.avatar && <img src={user.avatar} className='profile'/> }
                    <h1 className='min-w-0 wrap-anywhere'>Hi, {user.username}!</h1>
                </div>
                <button onClick={logout} className='max-md:hidden sketchy-border padded'>Log out</button>
            </div>

            <div className='flex flex-col sketchy-border padded md:max-w-[50%]'>
                <b>Information</b>
                <p>Name: {user.name}</p>
                <p>Email: {user.email}</p>
                <p>Status: {user.verification_status}</p>
                
                <p> </p>
                <div className='flex flex-row justify-between'>
                    <p>Hackatime: {hackatime.connected ? 'connected' : 'disconnected'}</p>
                    { !hackatime.connected && <a className='sketchy-underline s' href={`${API}/auth/hackatime/login`}>Connect Hackatime</a> }
                </div>
            </div>

            <button onClick={logout} className='md:hidden sketchy-border padded'>Log out</button>
        </div>
  );
}

export default Home