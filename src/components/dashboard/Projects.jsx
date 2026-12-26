import { useEffect, useState } from 'react';
import { API } from './Account';
import '../../css/dashboard/Projects.css';
import { logo_black } from '../../assets/assets';

const field = 'border rounded p-2 bg-white text-black';

export function ProjectCard({ project, children }) {
  return (
    <div className='project sketchy-border'>
      <img src={project.image_url || logo_black} alt="" />
      <div className='p-3'>
        <b>{project.title}</b>
        {project.author && <p>by {project.author}</p>}
        <p className='line-clamp-4'>{project.description}</p>
        <a href={project.demo_url} target="_blank" rel="noreferrer" className='block'>Try demo</a>
        <a href={project.code_url} target="_blank" rel="noreferrer">View code</a>
        {children}
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API}/api/projects`)
      .then((res) => res.ok ? res.json() : [])
      .then(setProjects);
  }, []);

  async function send(path, method, body) {
    const res = await fetch(`${API}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    setError(res.ok ? '' : data.error);
    return res.ok ? data : null;
  }

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const project = await send('/api/projects', 'POST',
      { ...values, shared: values.shared === 'on' });
    if (!project) return;
    setProjects((list) => [project, ...list]);
    form.reset();
  }

  async function toggle(id, shared) {
    const updated = await send(`/api/projects/${id}`, 'PATCH', { shared });
    if (updated) setProjects((list) => list.map((p) => p.id === id ? updated : p));
  }

  return (
    <>
      <form onSubmit={submit} className='flex flex-col gap-2 max-w-md mb-6'>
        <input name="title" placeholder="Title" required className={field} />
        <textarea name="description" placeholder="Description" required className={field} />
        <input name="demo_url" type="url" placeholder="Demo link" required className={field} />
        <input name="code_url" type="url" placeholder="GitHub link" required className={field} />
        <input name="image_url" type="url" placeholder="Image link (optional)" className={field} />
        <label><input name="shared" type="checkbox" /> Show in Community</label>
        <button className={field}>Submit</button>
        {error && <p>{error}</p>}
      </form>

      <div className='flex flex-wrap gap-4'>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p}>
            <label className='block'>
              <input type="checkbox" checked={p.shared}
                onChange={(e) => toggle(p.id, e.target.checked)} /> Show in Community
            </label>
          </ProjectCard>
        ))}
      </div>
    </>
  );
}