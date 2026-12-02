import { useState } from 'react';
import api, { errMsg } from '../api';
import { useAuth } from '../context/AuthContext';
import { fmtDate } from '../utils';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user.name);
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '' });
  const [msg, setMsg] = useState({ type: '', text: '' });

  const save = async (e) => {
    e.preventDefault();
    try {
      const body = { name };
      if (pw.newPassword) Object.assign(body, pw);
      const { data } = await api.put('/auth/me', body);
      setUser(data);
      setPw({ currentPassword: '', newPassword: '' });
      setMsg({ type: 'ok', text: 'Profile updated' });
    } catch (err) {
      setMsg({ type: 'err', text: errMsg(err) });
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-extrabold text-white">Profile</h1>
      <div className="card flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-brand grid place-items-center text-2xl font-bold text-white">{user.name[0].toUpperCase()}</div>
        <div>
          <p className="font-bold text-white text-lg">{user.name}</p>
          <p className="text-sm text-slate-400">{user.email}</p>
          <p className="text-xs text-slate-500">Member since {fmtDate(user.createdAt)}</p>
        </div>
      </div>
      <form onSubmit={save} className="card space-y-4">
        <div><label>Name</label><input value={name} onChange={(e) => setName(e.target.value)} required /></div>
        <div><label>Email</label><input value={user.email} disabled className="opacity-60" /></div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div><label>Current password</label><input type="password" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /></div>
          <div><label>New password</label><input type="password" minLength={6} value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /></div>
        </div>
        {msg.text && <p className={`text-sm ${msg.type === 'ok' ? 'text-gain' : 'text-loss'}`}>{msg.text}</p>}
        <button className="btn-primary">Save changes</button>
      </form>
    </div>
  );
}
