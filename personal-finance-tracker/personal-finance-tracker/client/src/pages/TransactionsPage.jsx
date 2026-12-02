import { useMemo, useState } from 'react';
import { Download, Hash, Plus, Sigma, TrendingUp, TrendingDown } from 'lucide-react';
import api, { errMsg } from '../api';
import useFinance from '../hooks/useFinance';
import PeriodTabs from '../components/PeriodTabs';
import StatCard from '../components/StatCard';
import { BarTrend, Donut } from '../components/Charts';
import TransactionList from '../components/TransactionList';
import TransactionModal from '../components/TransactionModal';
import { CATEGORIES, fmtDate, inr, PERIODS } from '../utils';

// One page component serves both /income and /expenses
export default function TransactionsPage({ type }) {
  const isIncome = type === 'income';
  const [period, setPeriod] = useState('monthly');
  const [category, setCategory] = useState('All');
  const { summary: s, transactions, loading, error, reload } = useFinance(period, type);
  const [modal, setModal] = useState(null);
  const label = PERIODS.find((p) => p.key === period).text;
  const color = isIncome ? '#34d399' : '#fb7185';

  const list = useMemo(() => (category === 'All' ? transactions : transactions.filter((t) => t.category === category)), [transactions, category]);

  const remove = async (t) => {
    if (!window.confirm(`Delete "${t.title}"?`)) return;
    try { await api.delete(`/transactions/${t._id}`); reload(); } catch (e) { alert(errMsg(e)); }
  };

  const exportCsv = () => {
    const rows = [['Title', 'Amount', 'Category', 'Date', 'Note'], ...list.map((t) => [t.title, t.amount, t.category, fmtDate(t.date), t.note || ''])];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = `${type}-${period}.csv`;
    a.click();
  };

  if (loading && !s) return <p className="text-slate-500">Loading…</p>;
  if (error && !s) return <p className="text-loss">{error}</p>;

  const total = isIncome ? s.income : s.expense;
  const count = isIncome ? s.incomeCount : s.expenseCount;
  const donut = isIncome ? s.incomeCategories : s.categories;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">{isIncome ? 'Income' : 'Expense'} overview</h1>
          <p className="text-sm text-slate-400">Track and manage your {isIncome ? 'income sources' : 'expenses'}</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <PeriodTabs value={period} onChange={setPeriod} />
          <button className="btn-primary" onClick={() => setModal({})}><Plus size={17} />Add {isIncome ? 'income' : 'expense'}</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={isIncome ? TrendingUp : TrendingDown} label={`Total ${type}`} value={inr(total)} hint={label} tone={isIncome ? 'gain' : 'loss'} />
        <StatCard icon={Sigma} label={`Average ${type}`} value={inr(count ? total / count : 0)} hint={`${count} transactions`} tone="brand" />
        <StatCard icon={Hash} label="Transactions" value={count} hint={label} tone="gold" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h2 className="font-bold text-white mb-3">{isIncome ? 'Income' : 'Expense'} trends <span className="text-xs text-slate-500 font-normal">({label})</span></h2>
          <BarTrend data={s.trend} dataKey={type} color={color} />
        </div>
        <div className="card">
          <h2 className="font-bold text-white mb-3">By category</h2>
          <Donut data={donut} />
        </div>
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <h2 className="font-bold text-white">{isIncome ? 'Income' : 'Expense'} transactions <span className="text-xs text-slate-500 font-normal">({label})</span></h2>
          <div className="flex gap-2">
            <select className="!w-auto" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>All</option>
              {CATEGORIES[type].map((c) => <option key={c}>{c}</option>)}
            </select>
            <button className="btn-ghost" onClick={exportCsv} disabled={!list.length}><Download size={16} />Export</button>
          </div>
        </div>
        <TransactionList items={list} onEdit={(tx) => setModal({ tx })} onDelete={remove} emptyText={`No ${type} recorded for this period.`} />
      </div>

      {modal && <TransactionModal tx={modal.tx} defaultType={type} onClose={() => setModal(null)} onSaved={reload} />}
    </div>
  );
}
