import { GetUser } from './Account';

function Community() {
    const [user, setUser] = GetUser();

    if (!user) return null;
    return (
        <h1>
            Here the community's projects will be shown :D
        </h1>
  );
}

export default Community