import { useEffect } from 'react'
import { GetUser, LOGOUT_HREF } from './Account';

function Home() {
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
            { user.avatar && <a href='#account'><img src={user.avatar} className='profile'/></a> }
            <h1>Hi, {user.name}!</h1>
            <button onClick={logout}>Log out</button>
        </>
  );
}

export default Home