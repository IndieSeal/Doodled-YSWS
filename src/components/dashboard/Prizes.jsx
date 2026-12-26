import { GetUser } from './Account';

function Prizes() {
    const [user, setUser] = GetUser();

    if (!user) return null;
    return (
        <h1>
            Real cool prizes you can earn :D
        </h1>
  );
}

export default Prizes