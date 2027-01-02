import { useEffect, useState } from 'react';
import { API, GetHackatime } from './Account';
import { ImageDrop } from '../Components'
import '../../css/dashboard/Projects.css';
import { logo_black } from '../../assets/assets';

const field = 'rounded p-2 text-black w-full';

function trackedSeconds(names = [], hackatimeProjects) {
  const linked = new Set(names);
  return hackatimeProjects.filter((h) => linked.has(h.name)).reduce((sum, h) => sum + h.total_seconds, 0);
}

function trackedHours(names, hackatimeProjects) {
  return (trackedSeconds(names, hackatimeProjects) / 3600).toFixed(1);
}

export function ProjectCard({ project, children, onClick, tracked }) {
  const Tag = onClick ? 'div' : 'a';
  const Class = onClick ? '' : 'common';
  const props = onClick ? { onClick } : { href: project.demo_url, target: '_blank' };
  return (
    <Tag className={`text-s-fluid project sketchy-border ${Class}`} {...props}>
      <img src={project.image_url || logo_black} />
      <div className='p-3 flex-1'>
        <div className='flex flex-row w-full justify-between gap-2'>
          <b className='line-clamp-1'>{project.title}</b>
          {tracked && <b className='text-gray-500'>{tracked}h</b>}
        </div>
        
        {project.username && <p className='text-xs-fluid'>by {project.username ?? project.author}</p>}
        <p className='line-clamp-5'>{project.description}</p>
        {children}
      </div>
    </Tag>
  );
}

function EmptyProjectCard({onClick}) {
  return (
    <div onClick={onClick} className='project flex sketchy-border justify-center items-center' style={{ '--sketch-z': 5 }}>
      <h1 className='title-fluid'>Create new</h1>
    </div>
  );
}

const STATUS = {
  pending: 'In review', requeued: 'In review', approved: 'Approved',
  changes: 'Changes requested', rejected: 'Rejected', reverted: 'Review undone',
  withdrawn: 'Withdrawn',
};

function ShipPanel({ project, form, hackatime, onShipped }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const inReview = ['pending', 'requeued'].includes(project.ship_status);
  // Check what is in the form right now, not only what was saved
  const seconds = hackatime.connected ? trackedSeconds(form.hackatime_projects, hackatime.projects) : 0;
  const approvedBefore = project.approved_tracked != null;
  const missing = [
    !form.title?.trim() && 'a title',
    !form.description?.trim() && 'a description',
    !form.code_url?.trim() && 'a repository link',
    !form.demo_url?.trim() && 'a demo link',
    !form.image_url && 'an image',
    !form.hackatime_projects?.length && 'a Hackatime project',
    !form.ai_disclosure?.trim() && 'an AI disclosure',
    seconds < 2 * 3600 && '2 hours on Hackatime',
    approvedBefore && seconds - project.approved_tracked < 3600 && '1 new hour since your last approval',
  ].filter(Boolean);
  // Shipping sends the saved version, so unsaved changes block it
  const list = (names) => [...(names ?? [])].sort().join('\n');
  const unsaved = ['title', 'description', 'code_url', 'demo_url', 'image_url', 'ai_disclosure', 'reviewer_notes']
    .some((key) => (form[key] || '').trim() !== (project[key] || '').trim())
    || list(form.hackatime_projects) !== list(project.hackatime_projects);

  async function ship() {
    if (!window.confirm('Ship the saved version of this project for review?')) return;
    setBusy(true);
    const res = await fetch(`${API}/api/projects/${project.id}/ship`, { method: 'POST' });
    const data = await res.json().catch(() => ({}));
    setError(res.ok ? '' : data.error || 'Something went wrong');
    if (res.ok) onShipped(data);
    setBusy(false);
  }

  return (
    <div className='flex flex-col gap-2 wrap-anywhere'>
      {project.ship_status && <b>{STATUS[project.ship_status]}</b>}
      {project.ship_note && <p>{project.ship_note}</p>}
      
      
      {!inReview && missing.length > 0 && <p>To ship you need:</p>}
      <div className='pl-8'>
        {missing.map((m) => (
          <li>{m}</li>
        ))}
      </div>


      {!inReview && unsaved && <p>You have unsaved changes. Press Update before shipping.</p>}
      {!inReview && (
        <button type='button' onClick={ship} disabled={busy || unsaved || missing.length > 0}
          className={`sketchy-border opposite ${field} disabled:opacity-50`}>{busy ? 'Shipping…' : 'Ship'}</button>
      )}
      {error && <p>{error}</p>}
    </div>
  );
}

let lastProjects = [];

export default function Projects() {
  const [projects, setProjects] = useState(lastProjects);
  useEffect(() => { lastProjects = projects; }, [projects]);

  const [formOpen, setFormOpen] = useState(false);
  const [error, setError] = useState('');
  const [image, setImage] = useState('');
  const [editing, setEditing] = useState(null);
  const [typed, setTyped] = useState(null);
  const [hackatime, setHackatime] = GetHackatime();
  // Community needs a demo to link to, and only saved projects can be shared
  const hasDemo = Boolean((typed?.demo_url ?? editing?.demo_url)?.trim());
  const optionalOnCreate = !editing ? '(optional)' : '';

  function edit(project) {
    if(project != null) openForm();
    else closeForm();
    setEditing(project);
    setTyped(null);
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
      ? list.map((p) => p.id === saved.id ? { ...p, ...saved } : p)
      : [saved, ...list]);
    form.reset();
    edit(null);
  }

  async function remove(project) {
    if (!window.confirm(`Delete ${project.title}? You can't undo this.`)) return;
    if (!await send(`/api/projects/${project.id}`, 'DELETE')) return;
    setProjects((list) => list.filter((p) => p.id !== project.id));
    edit(null);
  }

  async function toggle(id, shared) {
    const updated = await send(`/api/projects/${id}`, 'PATCH', { shared });
    if (updated) setProjects((list) => list.map((p) => p.id === id ? { ...p, ...updated } : p));
  }

  function openForm(){
    setFormOpen(true);
  }
  function closeForm(){
    setFormOpen(false);
  }

  return (
    <div className='flex flex-col max-md:justify-center'>
      <form key={editing?.id ?? 'new'} onSubmit={submit} onChange={(e) => {
        const data = new FormData(e.currentTarget);
        setTyped({ ...Object.fromEntries(data),
          ...(hackatime.connected && { hackatime_projects: data.getAll('hackatime') }) });
      }} className='new-project flex-col md:flex-row gap-4' style={{display: formOpen ? '' : 'none'}}>
        <div className='new-project sketchy-border flex flex-col gap-2 w-100 mb-6' style={{ '--sketch-radius': '64px'}}>
          <ImageDrop value={image} onChange={setImage} />
          <div className='sketchy-border bg-white'>
              <input name="title" defaultValue={editing?.title} placeholder="Title (required)" required className={field}/>
          </div>
          <div className='sketchy-border bg-white'>
              <textarea name="description" defaultValue={editing?.description} placeholder="Description (required)" required className={field} />
          </div>
          <div className='flex flex-col gap-2 md:flex-row w-full'>
            <div className='sketchy-border bg-white flex-1'>
                <input name="code_url" defaultValue={editing?.code_url} type="url" placeholder={`Repository link ${optionalOnCreate}`} className={field} />
            </div>
            <div className='sketchy-border bg-white flex-1'>
                <input name="demo_url" defaultValue={editing?.demo_url} type="url" placeholder={`Demo link ${optionalOnCreate}`} className={field} />
            </div>
          </div>
          {hackatime.connected ? (
            <div className='relative open:z-10'>
              <div className='invisible px-6'>Hackatime Projects {optionalOnCreate}</div>

              <details className='question sketchy-border absolute! inset-x-0 top-0 open:z-10'
                style={{ '--sketch-bg': 'white', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
                <summary>Hackatime Projects {optionalOnCreate}</summary>
                <fieldset className='pl-6'>
                  {hackatime.projects.map((h) => (
                  <label key={h.name} className='block'>
                    <input type="checkbox" name="hackatime" value={h.name}
                      defaultChecked={editing?.hackatime_projects?.includes(h.name)} />{' '}
                    {h.name} ({(h.total_seconds / 3600).toFixed(1)}h)
                  </label>
                ))}
                </fieldset>
              </details>
            </div>
          ) : <a href={`${API}/auth/hackatime/login`} className='sketchy-underline s'>Connect Hackatime</a>}
          
          <div className='flex flex-col mt-4 gap-2 md:flex-row w-full'>
            {editing && <button type="button" onClick={() => edit(null)} className={`sketchy-border opposite flex-1 ${field}`}>Cancel editing</button>}
            { !editing && ( <button type='button' onClick={closeForm} className={`sketchy-border opposite flex-1 ${field}`}>Cancel</button> )}
          
            <button type='submit' className={`sketchy-border opposite flex-1 ${field}`}>{ !editing ? 'Create' : 'Update' }</button>
          </div>
          
          {error && <p>{error}</p>}
        </div>
        { editing && ( <div className='new-project sketchy-border flex flex-col gap-2 mb-6' style={{ '--sketch-radius': '64px'}}>
          <div className='sketchy-border bg-white'>
            <textarea name="ai_disclosure" defaultValue={editing?.ai_disclosure} maxLength={2000}
              placeholder="AI disclosure: how did you use AI? Write None if you didn't" className={field} />
          </div>
          <div className='sketchy-border bg-white'>
            <textarea name="reviewer_notes" defaultValue={editing?.reviewer_notes} maxLength={2000}
              placeholder="Notes for the reviewer (optional)" className={field} />
          </div>
          {editing && hasDemo && (
            <label><input name="shared" type="checkbox" defaultChecked={editing.shared} /> Show in Community (once it's shipped)</label>
          )}

          {editing && <ShipPanel project={editing} hackatime={hackatime}
            form={{ ...editing, ...typed, image_url: image }} onShipped={(ship) => {
            setEditing({ ...editing, ...ship });
            setProjects((list) => list.map((p) => p.id === editing.id ? { ...p, ...ship } : p));
          }} />}
          {editing && !editing.ship_status && <button type='button' onClick={() => remove(editing)}
            className='sketchy-underline s self-center'>Delete project</button>}
        </div> )}
      </form>

      <h1 className='title-fluid mb-4 max-md:text-center'>Your projects</h1>
      <div className='flex flex-wrap gap-4 max-md:justify-center'>
        <EmptyProjectCard onClick={openForm}/>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onClick={() => edit(p)}
              tracked={hackatime.connected
              ? trackedHours(p.hackatime_projects, hackatime.projects) : null}>
          </ProjectCard>
        ))}
      </div>
    </div>
  );
}