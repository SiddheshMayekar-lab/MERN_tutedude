import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
function App() {
    const [mode, setMode] = useState('login');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [token, setToken] = useState(localStorage.getItem('token') || '');
    const [profile, setProfile] = useState(null);
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);
    function logout() {
        localStorage.removeItem('token');
        setToken(''); setProfile(null); setPassword(''); setMessage('');
    }
    useEffect(() => {
        if (!token) return;
        let active = true;
        fetch(`${API}/protected`, { headers: { Authorization: `Bearer ${token}` } })
            .then(async response => {
                const data = await response.json();
                if (!active) return;
                if (response.status === 401) { logout(); setMessage(data.message); }
                else if (!response.ok) setMessage(data.message || 'Request failed');
                else setProfile(data);
            }).catch(() => { if (active) setMessage('Unable to connect to server'); });
        return () => { active = false; };
    }, [token]);
    async function submit(event) {
        event.preventDefault(); setBusy(true); setMessage('');
        try {
            const response = await fetch(`${API}/${mode}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message);
            if (mode === 'register') { setMode('login'); setMessage(data.message); }
            else { localStorage.setItem('token', data.token); setToken(data.token); }
            setPassword('');
        } catch (error) { setMessage(error.message); }
        finally { setBusy(false); }
    }
    return <main><section className="card"><span className="brand">AUTH / JWT</span>{token ? <><h1>Dashboard</h1><p>{profile ? `Welcome, ${profile.username}` : 'Verifying your session...'}</p>{profile && <p>{profile.message}</p>}<button onClick={logout}>Logout</button></> : <><h1>{mode === 'login' ? 'Welcome back' : 'Create account'}</h1><p>Secure authentication demo</p><form onSubmit={submit}><label>Username<input required value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" /></label><label>Password<input required type="password" minLength={mode === 'register' ? 6 : undefined} value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} /></label><button disabled={busy}>{busy ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}</button></form><button className="switch" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setMessage(''); setPassword(''); }}>{mode === 'login' ? 'New user? Register' : 'Already registered? Login'}</button></>}{message && <p role="status" className="message">{message}</p>}</section></main>;
}
createRoot(document.getElementById('root')).render(<App />);
