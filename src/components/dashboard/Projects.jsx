import { useEffect, useState } from 'react';
import { API } from './Account';
import { ImageDrop } from '../Components'
import '../../css/dashboard/Projects.css';
import { logo_black } from '../../assets/assets';

const field = 'rounded p-2 text-black w-full';

export function ProjectCard({ project, children }) {
  return (
    <a className='project sketchy-border' style={{ '--sketch-z': 5 }} href={project.demo_url} target='_blank'>
      <img src={project.image_url || logo_black} />
      <div className='p-3 flex-1'>
        <b>{project.title}</b>
        {project.author && <p>by {project.author}</p>}
        <p className='line-clamp-4'>{project.description}</p>
        {children}
      </div>
    </a>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [image, setImage] = useState('');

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
      { ...values, image_url: image, shared: values.shared === 'on' });
    if (!project) return;
    setProjects((list) => [project, ...list]);
    form.reset();
    setImage('');
  }

  async function toggle(id, shared) {
    const updated = await send(`/api/projects/${id}`, 'PATCH', { shared });
    if (updated) setProjects((list) => list.map((p) => p.id === id ? updated : p));
  }

  // Maybe show how the card would look once its published?
  /*function getFormInformation(){
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    values.image_url = image;
  }*/

  return (
    <>
      <form onSubmit={submit} className='flex flex-col gap-2 max-w-md mb-6'>
        <div className='sketchy-border bg-white'>
            <input name="title" placeholder="Title" required className={field}/>
        </div>
        <div className='sketchy-border bg-white'>
            <textarea name="description" placeholder="Description" required className={field} />
        </div>
        <div className='sketchy-border bg-white'>
            <input name="demo_url" type="url" placeholder="Demo link" required className={field} />
        </div>
        <div className='sketchy-border bg-white'>
            <input name="code_url" type="url" placeholder="Repository link" required className={field} />
        </div>
        <ImageDrop value={image} onChange={setImage} />
        <label><input name="shared" type="checkbox" /> Show in Community</label>
        <button className={`sketchy-border ${field}`}>Submit</button>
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