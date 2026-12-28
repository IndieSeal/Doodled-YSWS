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
    <>
      <h1 className='title-fluid mb-4 max-md:text-center'>Community-made projects</h1>
      <div className='flex max-md:justify-center max-md:w-full flex-wrap gap-4'>
        {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>

      {projects.length === 0 && (
        <div className='star-background title-fluid flex flex-col w-full h-full items-center justify-center'>
          <h1>No projects shared yet.</h1>
          <p>how about you submit one? :D</p>
          <p className='text-fluid'>it will show up here, hehe</p>
        </div>
      )}
    </>
  );
}