import React, { useState, useEffect } from 'react';
import api from './api';
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState(0);
  const message = err => err.response?.data?.message || 'Could not connect to the server.';
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    api.get('/', { params: { search }, signal: controller.signal }).then(res => setTasks(res.data)).catch(err => {
      if (!controller.signal.aborted) setError(message(err));
    }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [search, refresh]);
  function reset() { setTitle(''); setDescription(''); setEditing(null); }
  async function action(fn) {
    setBusy(true); setError('');
    try { await fn(); setRefresh(n => n + 1); }
    catch (err) { setError(message(err)); }
    finally { setBusy(false); }
  }
  function submit(e) {
    e.preventDefault();
    if (!title.trim()) return setError('Enter a task title.');
    action(async () => {
      const data = { title, description };
      if (editing) await api.put(`/${editing}`, data); else await api.post('/', data);
      reset();
    });
  }
  const visible = tasks.filter(task => filter === 'all' || task.status === filter);
  return <main><header><span>PERSONAL PLANNER</span><h1>My Tasks</h1><p>Organize your day, one task at a time.</p></header>
    <form onSubmit={submit}><h2>{editing ? 'Edit task' : 'Add a task'}</h2>
      <label>Task title<input required maxLength={120} value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to be done?" /></label>
      <label>Description<textarea maxLength={1000} value={description} onChange={e => setDescription(e.target.value)} placeholder="Optional details" /></label>
      <button disabled={busy}>{editing ? 'Save changes' : 'Add task'}</button> {editing && <button type="button" className="secondary" onClick={reset}>Cancel</button>}
    </form>
    <section className="toolbar"><input aria-label="Search tasks" placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)} /><select aria-label="Filter status" value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All tasks</option><option value="pending">Pending</option><option value="completed">Completed</option></select></section>
    {error && <p role="alert" className="error">{error} <button onClick={() => setRefresh(n => n + 1)}>Retry</button></p>}
    {loading ? <p>Loading tasks...</p> : visible.length === 0 ? <p className="empty">No tasks found.</p> : visible.map(task => <article key={task._id}><input aria-label={`Mark ${task.title} ${task.status === 'pending' ? 'completed' : 'pending'}`} type="checkbox" checked={task.status === 'completed'} disabled={busy} onChange={() => action(() => api.patch(`/${task._id}/status`, { status: task.status === 'pending' ? 'completed' : 'pending' }))} /><div className="details"><h3 className={task.status === 'completed' ? 'done' : ''}>{task.title}</h3><p>{task.description}</p><small>{task.status}</small></div><div className="actions"><button className="secondary" disabled={busy} onClick={() => { setEditing(task._id); setTitle(task.title); setDescription(task.description); }}>Edit</button><button className="delete" disabled={busy} onClick={() => { if (window.confirm('Delete this task?')) action(async () => { await api.delete(`/${task._id}`); if (editing === task._id) reset(); }); }}>Delete</button></div></article>)}
  </main>;
}
