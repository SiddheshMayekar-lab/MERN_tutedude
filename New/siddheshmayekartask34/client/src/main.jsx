import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
async function request(path, data) {
  const response = await fetch(API + path, data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : undefined);
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'Request failed');
  return result;
}
function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [user, setUser] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all([request('/users'), request('/posts')]).then(([u, p]) => { setUsers(u); setPosts(p); }).catch(e => setMessage(e.message)).finally(() => setLoading(false));
  }, []);
  async function addUser(e) {
    e.preventDefault(); setBusy(true);
    try {
      const created = await request('/users', { name, email });
      setUsers(old => [...old, created]); setUser(created._id); setName(''); setEmail(''); setMessage('User added successfully.');
    } catch (e) { setMessage(e.message); } finally { setBusy(false); }
  }
  async function addPost(e) {
    e.preventDefault(); setBusy(true);
    try {
      const created = await request('/posts', { title, content, user });
      setPosts(old => [created, ...old]); setTitle(''); setContent(''); setMessage('Post published successfully.');
    } catch (e) { setMessage(e.message); } finally { setBusy(false); }
  }
  return <><header><div className="wrap"><h1>Post Board</h1><p>Users and posts · Mongoose schema reference</p></div></header><main className="wrap">
    {message && <p className="notice" role="status">{message}</p>}
    <div className="forms"><form onSubmit={addUser}><h2>Add user</h2><label>Name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Enter name" /></label><label>Email<input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email" /></label><button disabled={busy || loading}>Create user</button></form>
    <form onSubmit={addPost}><h2>Create post</h2><label>Author<select required value={user} onChange={e => setUser(e.target.value)}><option value="">Select user</option>{users.map(u => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}</select></label><label>Title<input required value={title} onChange={e => setTitle(e.target.value)} /></label><label>Content<textarea required rows="4" value={content} onChange={e => setContent(e.target.value)} /></label><button disabled={busy || loading || !users.length}>Publish post</button></form></div>
    <h2>All posts ({posts.length})</h2>{loading ? <p>Loading...</p> : !posts.length ? <p>No posts yet. Create a user and publish a post.</p> : posts.map(p => <article key={p._id}><h3>{p.title}</h3><p>{p.content}</p><small>By {p.user?.name || 'Unknown user'} · {p.user?.email || 'Email unavailable'}</small></article>)}
  </main></>;
}
createRoot(document.getElementById('root')).render(<App />);
