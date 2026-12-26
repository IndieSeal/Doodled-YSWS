import { GetUser } from './Account';

function Home() {
    const [user, setUser] = GetUser();

    if (!user) return null;
    return (
        <>
            { user.avatar && <a href='#account'><img src={user.avatar} className='profile'/></a> }
            <h1>Hi, {user.name}!</h1>
        </>
  );
}

export default Home