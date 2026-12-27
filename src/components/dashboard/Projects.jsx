import { useEffect, useState } from 'react';
import { API } from './Account';
import { ImageDrop } from '../Components'
import '../../css/dashboard/Projects.css';
import { logo_black } from '../../assets/assets';

const field = 'rounded p-2 text-black w-full';

function trackedHours(names = [], hackatimeProjects) {
  const linked = new Set(names);
  const seconds = hackatimeProjects.filter((h) => linked.has(h.name)).reduce((sum, h) => sum + h.total_seconds, 0);
  return (seconds / 3600).toFixed(1);
}

export function ProjectCard({ project, children, onClick, tracked }) {
  const Tag = onClick ? 'div' : 'a';
  const props = onClick ? { onClick } : { href: project.demo_url, target: '_blank' };
  return (
    <Tag className='project sketchy-border' style={{ '--sketch-z': 5 }} {...props}>
      <img src={project.image_url || logo_black} alt="" />
      <div className='p-3 flex-1'>
        <div className='flex flex-row w-full justify-between gap-2'>
          <b className='line-clamp-1'>{project.title}</b>
          {tracked && <b className='text-gray-500'>{tracked}h</b>}
        </div>
        
        {project.author && <p>by {project.author}</p>}
        <p className='line-clamp-4'>{project.description}</p>
        {children}
      </div>
    </Tag>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [image, setImage] = useState('');
  const [editing, setEditing] = useState(null);
  const [hackatime, setHackatime] = useState({ connected: false, projects: [] });

  useEffect(() => {
    fetch(`${API}/api/hackatime`)
      .then((res) => res.ok ? res.json() : { connected: false, projects: [] })
      .then(setHackatime);
  }, []);

  function edit(project) {
    setEditing(project);
    setImage(project?.image_url || '');
    setError('');
    window.scrollTo(0, 0);
  }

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
    const data = new FormData(form);
    const values = Object.fromEntries(data);
    const body = {
      ...values, image_url: image, shared: values.shared === 'on',
      hackatime_projects: hackatime.connected
        ? data.getAll('hackatime') : editing?.hackatime_projects ?? [],
    };
    const saved = await send(
      editing ? `/api/projects/${editing.id}` : '/api/projects',
      editing ? 'PUT' : 'POST', body);
    if (!saved) return;
    setProjects((list) => editing
      ? list.map((p) => p.id === saved.id ? saved : p)
      : [saved, ...list]);
    form.reset();
    edit(null);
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
      <form key={editing?.id ?? 'new'} onSubmit={submit} className='flex flex-col gap-2 max-w-md mb-6'>
        <div className='sketchy-border bg-white'>
            <input name="title" defaultValue={editing?.title} placeholder="Title" required className={field}/>
        </div>
        <div className='sketchy-border bg-white'>
            <textarea name="description" defaultValue={editing?.description} placeholder="Description" required className={field} />
        </div>
        <div className='sketchy-border bg-white'>
            <input name="demo_url" defaultValue={editing?.demo_url} type="url" placeholder="Demo link" required className={field} />
        </div>
        <div className='sketchy-border bg-white'>
            <input name="code_url" defaultValue={editing?.code_url} type="url" placeholder="Repository link" required className={field} />
        </div>
        <ImageDrop value={image} onChange={setImage} />
        <label><input name="shared" type="checkbox" defaultChecked={editing?.shared} /> Show in Community</label>
        {hackatime.connected ? (
          <fieldset className='max-h-40 overflow-y-auto'>
            <legend>Hackatime projects</legend>
            {hackatime.projects.map((h) => (
              <label key={h.name} className='block'>
                <input type="checkbox" name="hackatime" value={h.name}
                  defaultChecked={editing?.hackatime_projects?.includes(h.name)} />{' '}
                {h.name} ({(h.total_seconds / 3600).toFixed(1)}h)
              </label>
            ))}
          </fieldset>
        ) : <a href={`${API}/auth/hackatime/login`}>Connect Hackatime</a>}
        {editing && <button type="button" onClick={() => edit(null)}>Cancel editing</button>}
        <button className={`sketchy-border ${field}`}>Submit</button>
        {error && <p>{error}</p>}
      </form>

      <div className='flex flex-wrap gap-4'>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onClick={() => edit(p)}
              tracked={hackatime.connected
              ? trackedHours(p.hackatime_projects, hackatime.projects) : null}>
            <label className='block' onClick={(e) => e.stopPropagation()}>
              <input type="checkbox" checked={p.shared}
                onChange={(e) => toggle(p.id, e.target.checked)} /> Show in Community
            </label>
          </ProjectCard>
        ))}
      </div>
    </>
  );
}