import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { errMsg } from '../api';

export default function Auth({ mode }) {
  const { login, register } = useAuth();
  const isLogin = mode === 'login';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      if (isLogin) await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
    } catch (err) {
      setError(errMsg(err));
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center p-4 bg-[radial-gradient(ellipse_at_top,#1e2847_0%,#0a0f1e_60%)]">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4 p-7">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-brand grid place-items-center"><Wallet className="text-white" /></div>
          <div>
            <h1 className="text-xl font-extrabold text-white leading-tight">Personal Finance Tracker</h1>
            <p className="text-xs text-slate-400">{isLogin ? 'Log in to see your money at a glance' : 'Create your account'}</p>
          </div>
        </div>
        {!isLogin && <div><label>Full name</label><input required value={form.name} onChange={(e) => set('name', e.target.value)} /></div>}
        <div><label>Email</label><input required type="email" value={form.email} onChange={(e) => set('email', e.target.value)} /></div>
        <div><label>Password</label><input required type="password" minLength={6} value={form.password} onChange={(e) => set('password', e.target.value)} /></div>
        {error && <p className="text-sm text-loss">{error}</p>}
        <button disabled={busy} className="btn-primary w-full">{busy ? 'Please wait…' : isLogin ? 'Log in' : 'Create account'}</button>
        <p className="text-sm text-center text-slate-400">
          {isLogin ? 'New here? ' : 'Already have an account? '}
          <Link className="text-brand-soft font-semibold" to={isLogin ? '/register' : '/login'}>{isLogin ? 'Create an account' : 'Log in'}</Link>
        </p>
      </form>
    </div>
  );
}
