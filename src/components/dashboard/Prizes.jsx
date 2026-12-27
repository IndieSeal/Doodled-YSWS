import { GetUser } from './Account';

function Prizes() {
    const [user, setUser] = GetUser();

    if (!user) return null;
    return (
        <div className='star-background title-fluid flex flex-col w-full h-full items-center justify-center'>
          <h1>The store is still under construction</h1>
          <p>soon (tm)</p>
        </div>
  );
}

export default Prizes