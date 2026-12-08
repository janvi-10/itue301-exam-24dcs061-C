import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [mode, setMode] = useState('login');
  const [f, setF] = useState({ name: '', email: '', password: '', phone: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      if (mode === 'register') await api('/auth/register', { method: 'POST', body: f });
      const d = await api('/auth/login', { method: 'POST', body: { email: f.email, password: f.password } });
      login(d.customer, d.token);
      nav(d.customer.role === 'agent' ? '/agent' : '/my-parcels');
    } catch (e2) { setErr(e2.message); } finally { setBusy(false); }
  }
  return (
    <main className="login">
      <section className="hero">
        <h1>Know exactly where your parcel is.</h1>
        <p>Book in under a minute, track every handover from hub to doorstep.</p>
        <svg viewBox="0 0 400 90" className="route" aria-hidden>
          <path d="M10 70 C 90 10, 170 90, 250 40 S 360 20, 390 45" fill="none" stroke="#FFB400" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
          {[[10, 70], [250, 40], [390, 45]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill={i === 2 ? '#FFB400' : '#fff'} />)}
        </svg>
      </section>
      <form className="panel" onSubmit={submit}>
        <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
        {mode === 'register' && <><label>Full name<input required value={f.name} onChange={set('name')} /></label>
          <label>Phone<input value={f.phone} onChange={set('phone')} /></label></>}
        <label>Email<input type="email" required value={f.email} onChange={set('email')} /></label>
        <label>Password<input type="password" required minLength={6} value={f.password} onChange={set('password')} /></label>
        {err && <p className="error" role="alert">{err}</p>}
        <button className="btn" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'}</button>
        <button type="button" className="link" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setErr(''); }}>
          {mode === 'login' ? 'New here? Create an account' : 'Have an account? Log in'}
        </button>
      </form>
    </main>
  );
}
