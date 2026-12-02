import { NavLink, Outlet } from 'react-router-dom';
import { ArrowDownCircle, ArrowUpCircle, LayoutDashboard, LogOut, UserRound, Wallet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/income', label: 'Income', icon: ArrowDownCircle },
  { to: '/expenses', label: 'Expenses', icon: ArrowUpCircle },
  { to: '/profile', label: 'Profile', icon: UserRound },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const initial = user?.name?.[0]?.toUpperCase() || '?';
  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden md:flex md:w-60 shrink-0 flex-col border-r border-ink-700 bg-ink-900 p-4 sticky top-0 h-screen">
        <div className="flex items-center gap-2 px-2 py-3 mb-4">
          <div className="h-9 w-9 rounded-xl bg-brand grid place-items-center"><Wallet size={18} className="text-white" /></div>
          <span className="font-extrabold text-white text-lg leading-tight">Finance<br />Tracker</span>
        </div>
        <nav className="space-y-1 flex-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive ? 'bg-brand/15 text-brand-soft' : 'text-slate-400 hover:bg-ink-800 hover:text-white'}`}>
              <Icon size={18} />{label}
            </NavLink>
          ))}
        </nav>
        <button onClick={logout} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-400 hover:bg-loss/15 hover:text-loss"><LogOut size={18} />Logout</button>
      </aside>

      <div className="flex-1 min-w-0 pb-20 md:pb-0">
        <header className="flex items-center justify-between px-5 md:px-8 py-4 border-b border-ink-700">
          <p className="font-extrabold text-white md:hidden">Finance Tracker</p>
          <p className="hidden md:block text-slate-400 text-sm">Welcome back, <span className="text-white font-semibold">{user?.name}</span></p>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-white leading-tight">{user?.name}</p>
              <p className="text-xs text-slate-500">{user?.email}</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-brand grid place-items-center font-bold text-white">{initial}</div>
          </div>
        </header>
        <main className="p-5 md:p-8 max-w-6xl mx-auto"><Outlet /></main>
      </div>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 bg-ink-900 border-t border-ink-700">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) => `flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold ${isActive ? 'text-brand-soft' : 'text-slate-500'}`}>
            <Icon size={19} />{label}
          </NavLink>
        ))}
        <button onClick={logout} className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-slate-500"><LogOut size={19} />Logout</button>
      </nav>
    </div>
  );
}
