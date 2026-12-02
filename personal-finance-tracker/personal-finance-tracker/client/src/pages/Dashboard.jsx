import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PiggyBank, Plus, TrendingDown, Wallet } from 'lucide-react';
import api, { errMsg } from '../api';
import useFinance from '../hooks/useFinance';
import PeriodTabs from '../components/PeriodTabs';
import StatCard from '../components/StatCard';
import Gauge from '../components/Gauge';
import { Donut, TrendChart } from '../components/Charts';
import TransactionList from '../components/TransactionList';
import TransactionModal from '../components/TransactionModal';
import { inr, PALETTE, PERIODS } from '../utils';

export default function Dashboard() {
  const [period, setPeriod] = useState('monthly');
  const { summary: s, transactions, loading, error, reload } = useFinance(period);
  const [modal, setModal] = useState(null); // null | { tx? }
  const label = PERIODS.find((p) => p.key === period).text;

  const remove = async (t) => {
    if (!window.confirm(`Delete "${t.title}"?`)) return;
    try { await api.delete(`/transactions/${t._id}`); reload(); } catch (e) { alert(errMsg(e)); }
  };

  if (loading && !s) return <p className="text-slate-500">Loading dashboard…</p>;
  if (error && !s) return <p className="text-loss">{error}</p>;

  const spentPct = s.income ? (s.expense / s.income) * 100 : s.expense ? 100 : 0;
  const savePct = s.income ? Math.max(0, (s.balance / s.income) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Finance dashboard</h1>
          <p className="text-sm text-slate-400">Your income and spending — {label.toLowerCase()}</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <PeriodTabs value={period} onChange={setPeriod} />
          <button className="btn-primary" onClick={() => setModal({})}><Plus size={17} />Add transaction</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={Wallet} label="Net balance" value={inr(s.balance)} hint={`${s.count} transactions`} tone="brand" />
        <StatCard icon={TrendingDown} label={`${label} expenses`} value={inr(s.expense)} hint={`${s.expenseCount} expense entries`} tone="loss" />
        <StatCard icon={PiggyBank} label={`${label} savings`} value={inr(Math.max(s.balance, 0))} hint={`${s.savingsRate}% of income`} tone="gold" />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Gauge label="Income" amount={s.income} percent={s.income ? 100 : 0} color="#34d399" />
        <Gauge label="Spent" amount={s.expense} percent={spentPct} color="#fb7185" />
        <Gauge label="Savings" amount={Math.max(s.balance, 0)} percent={savePct} color="#fbbf24" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h2 className="font-bold text-white mb-1">Income vs expense</h2>
          <p className="text-xs text-slate-500 mb-3">{label}</p>
          <TrendChart data={s.trend} />
        </div>
        <div className="card">
          <h2 className="font-bold text-white mb-3">Spending by category</h2>
          {s.categories.length === 0 ? <p className="text-sm text-slate-500 py-10 text-center">No expenses yet</p> : (
            <ul className="space-y-3">
              {s.categories.map((c, i) => (
                <li key={c.name}>
                  <div className="flex justify-between text-sm"><span>{c.name}</span><span className="font-semibold text-white">{inr(c.value)}</span></div>
                  <div className="h-1.5 rounded bg-ink-700 mt-1.5"><div className="h-full rounded" style={{ width: `${c.percent}%`, background: PALETTE[i % PALETTE.length] }} /></div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <h2 className="font-bold text-white mb-3">Expense distribution</h2>
          <Donut data={s.categories} empty="Add an expense to see the split" />
        </div>
        <div className="card">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-bold text-white">Recent transactions</h2>
            <span className="text-xs text-slate-500">Newest first</span>
          </div>
          <TransactionList items={transactions.slice(0, 6)} onEdit={(tx) => setModal({ tx })} onDelete={remove} />
          {transactions.length > 6 && (
            <p className="text-center text-sm pt-3">
              <Link to="/expenses" className="text-brand-soft font-semibold">View expenses</Link>{' · '}
              <Link to="/income" className="text-brand-soft font-semibold">View income</Link>
            </p>
          )}
        </div>
      </div>

      {modal && <TransactionModal tx={modal.tx} onClose={() => setModal(null)} onSaved={reload} />}
    </div>
  );
}
