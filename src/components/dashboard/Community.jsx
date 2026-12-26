import { useEffect, useState } from 'react';
import { API } from './Account';
import { ProjectCard } from './Projects';

export default function Community() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch(`${API}/api/community`)
      .then((res) => res.ok ? res.json() : [])
      .then(setProjects);
  }, []);

  return (
    <div className='flex flex-wrap gap-4'>
      {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
      {projects.length === 0 && <p>No projects shared yet.</p>}
    </div>
  );
}