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
        <>
            <div className='flex flex-row items-center gap-4 title-fluid w-full'>
                { user.avatar && <img src={user.avatar} className='profile'/> }
                <h1>Hi, {user.username}!</h1>
                <button onClick={logout} className='sketchy-border padded mx-auto'>Log out</button>
            </div>

            <div className='flex flex-col sketchy-border padded md:max-w-[50%]'>
                <b>Information</b>
                <p>Name: {user.name}</p>
                <p>Email: {user.email}</p>
                <p>Status: {user.verification_status}</p>
                <p> </p>
                <div className='flex flex-row justify-between'>
                    <p>Hackatime: {hackatime.connected ? 'connected' : 'disconnected'}</p>
                    <a href={`${API}/auth/hackatime/${ !hackatime.connected ? 'login' : 'logout'}`}>{ !hackatime.connected ? 'Connect Hackatime' : 'Disconnect Hackatime'}</a>
                </div>
            </div>
        </>
  );
}

export default Home