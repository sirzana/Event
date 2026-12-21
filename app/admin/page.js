'use client';

import { useEffect, useState } from 'react';

const fieldDefs = {
  events: [
    ['title','Title','text'], ['slug','Slug','text'], ['description','Description','textarea'], ['category','Category','select','Wedding,Corporate,Cultural,Youth,Concert'],
    ['venue','Venue','text'], ['city','City','text'], ['event_date','Date','date'], ['start_time','Start time','time'], ['capacity','Capacity','number'],
    ['image_url','Cover image URL','url'], ['status','Status','select','draft,published,archived'], ['seo_title','SEO title','text'], ['seo_description','SEO description','textarea'],
  ],
  blogs: [
    ['title','Title','text'], ['slug','Slug','text'], ['excerpt','Excerpt','textarea'], ['cover_image','Cover image URL','url'],
    ['content','Rich text HTML','textarea'], ['status','Status','select','draft,published'], ['published_at','Publish date','datetime-local'],
    ['seo_title','SEO title','text'], ['seo_description','SEO description','textarea'],
  ],
  gallery: [['title','Title','text'],['image_url','Image URL','url'],['alt_text','Alt text','text'],['sort_order','Sort order','number']],
  testimonials: [['name','Name','text'],['role','Role / organisation','text'],['quote','Quote','textarea'],['image_url','Photo URL','url'],['is_featured','Featured','select','1,0']],
  clients: [['name','Client name','text'],['logo_url','Logo URL','url'],['website_url','Website URL','url'],['sort_order','Sort order','number']],
};

export default function AdminPage() {
  const [resource, setResource] = useState('events');
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [session, setSession] = useState(null);

  useEffect(() => {
    fetch('/api/admin/session')
      .then((res) => {
        if (!res.ok) {
          window.location.href = '/admin/login';
          return null;
        }
        return res.json();
      })
      .then(setSession);
  }, []);

  const canManage = (item) =>
    Boolean(session && (session.permissions.includes('*') || session.permissions.includes(item)));

  useEffect(() => {
    if (!session) return;
    const available = Object.keys(fieldDefs).filter((item) =>
      session.permissions.includes('*') || session.permissions.includes(item)
    );
    if (available.length && !available.includes(resource)) setResource(available[0]);
  }, [session]);

  async function load(selected = resource) {
    const res = await fetch(`/api/admin/${selected}`);
    setRows(res.ok ? await res.json() : []);
  }
  useEffect(() => { setForm({}); setEditing(null); load(resource); }, [resource]);

  function edit(row) {
    const copy = { ...row };
    if (copy.event_date) copy.event_date = String(copy.event_date).slice(0, 10);
    if (copy.published_at) copy.published_at = String(copy.published_at).replace(' ', 'T').slice(0, 16);
    setForm(copy); setEditing(row.id);
  }
  async function save(e) {
    e.preventDefault();
    setMessage('');
    const res = await fetch(`/api/admin/${resource}`, {
      method: editing ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editing ? { ...form, id: editing } : form),
    });
    if (res.ok) { setForm({}); setEditing(null); setMessage('Saved successfully.'); load(); }
    else setMessage((await res.json()).error || 'Could not save.');
  }
  async function remove(row) {
    if (!window.confirm(`Delete "${row.title || row.name}"?`)) return;
    await fetch(`/api/admin/${resource}`, { method: 'DELETE', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ id: row.id }) });
    load();
  }
  async function logout() {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    window.location.href = '/admin/login';
  }
  const fields = fieldDefs[resource];
  return (
    <main className="admin-shell">
      <aside className="admin-nav">
        <h1>VIP Group Admin</h1>
        {Object.keys(fieldDefs).filter(canManage).map((item) => <button key={item} className={resource === item ? 'active' : ''} onClick={() => setResource(item)}>{item}</button>)}
        <button onClick={logout}>Sign out</button>
      </aside>
      <section className="admin-content">
        <header className="admin-header"><h2>{editing ? 'Edit' : 'Manage'} {resource}</h2>{session && <span>{session.role} · {session.username}</span>}{message && <p role="status">{message}</p>}</header>
        {canManage(resource) ? (
        <form className="admin-form" onSubmit={save}>
          {fields.map(([name,label,type,options]) => (
            <label key={name}>{label}
              {type === 'textarea' ? (
                <textarea rows={name === 'content' ? 10 : 3} value={form[name] ?? ''} onChange={(e) => setForm({...form,[name]:e.target.value})} />
              ) : type === 'select' ? (
                <select value={form[name] ?? options.split(',')[0]} onChange={(e) => setForm({...form,[name]:e.target.value})}>
                  {options.split(',').map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              ) : (
                <input type={type} value={form[name] ?? ''} onChange={(e) => setForm({...form,[name]:e.target.value})} required={['title','slug','name','quote','image_url'].includes(name)} />
              )}
            </label>
          ))}
          <div className="admin-actions"><button className="btn btn-dark" type="submit">{editing ? 'Update' : 'Create'}</button>{editing && <button type="button" className="btn" onClick={() => { setEditing(null); setForm({}); }}>Cancel</button>}</div>
        </form>
        ) : <p className="empty">Your role has view-only access to this section.</p>}
        <div className="admin-list">
          {rows.map((row) => <article key={row.id}>
            <div><strong>{row.title || row.name || row.slug}</strong><small>{row.status || row.category || ''}</small></div>
            {canManage(resource) && (
              <div><button onClick={() => edit(row)}>Edit</button><button onClick={() => remove(row)}>Delete</button></div>
            )}
          </article>)}
        </div>
      </section>
    </main>
  );
}
