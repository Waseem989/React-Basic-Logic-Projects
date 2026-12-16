import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

function Form({ title, fields, submitLabel, onSubmit, footer }) {
  const [vals, setVals] = useState({});
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setErr(''); setBusy(true);
    try { await onSubmit(vals); } catch (x) { setErr(x.message); } finally { setBusy(false); }
  };
  return (
    <form className="card auth" onSubmit={submit}>
      <h2>{title}</h2>
      {fields.map((f) => (
        <label key={f.name}>
          {f.label}
          <input type={f.type || 'text'} required value={vals[f.name] || ''}
            onChange={(e) => setVals({ ...vals, [f.name]: e.target.value })} />
        </label>
      ))}
      {err && <p className="error">{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Wait…' : submitLabel}</button>
      {footer}
    </form>
  );
}

export function Login() {
  const { user, login } = useAuth();
  const nav = useNavigate();
  if (user) return <Navigate to="/" replace />;
  return (
    <Form title="Login" submitLabel="Login"
      fields={[{ name: 'email', label: 'Email', type: 'email' }, { name: 'password', label: 'Password', type: 'password' }]}
      onSubmit={async (v) => { await login(v.email, v.password); nav('/dashboard'); }}
      footer={<><p className="muted">Don't have an account? <Link to="/register">Register</Link></p>
        <p className="muted hint">Demo: ali@blog.com / User@123 (also sara, hamza, ayesha). bilal@blog.com is blocked.</p></>} />
  );
}

export function Register() {
  const { user, register } = useAuth();
  const nav = useNavigate();
  if (user) return <Navigate to="/" replace />;
  return (
    <Form title="Register" submitLabel="Create account"
      fields={[{ name: 'name', label: 'Name' }, { name: 'email', label: 'Email', type: 'email' }, { name: 'password', label: 'Password (min 6)', type: 'password' }]}
      onSubmit={async (v) => { await register(v.name, v.email, v.password); nav('/dashboard'); }}
      footer={<p className="muted">Already have an account? <Link to="/login">Login</Link></p>} />
  );
}

export function AdminLogin() {
  const { user, adminLogin } = useAuth();
  const nav = useNavigate();
  if (user) return <Navigate to="/" replace />;
  return (
    <Form title="🔐 Admin Login" submitLabel="Admin Login"
      fields={[{ name: 'email', label: 'Admin Email', type: 'email' }, { name: 'password', label: 'Admin Password', type: 'password' }]}
      onSubmit={async (v) => { await adminLogin(v.email, v.password); nav('/admin'); }}
      footer={<p className="muted hint">Demo: admin1@blog.com or admin2@blog.com / Admin@123</p>} />
  );
}
