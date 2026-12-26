import { GetUser } from './Account';

function Projects() {
    const [user, setUser] = GetUser();

    if (!user) return null;
    return (
        <h1>
            Here arae your projects
        </h1>
  );
}

export default Projects