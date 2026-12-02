import { useState } from 'react';
import { X } from 'lucide-react';
import api, { errMsg } from '../api';
import { CATEGORIES, toInputDate } from '../utils';

// Used for both "add" and "edit". Pass `tx` to edit, `defaultType` to add.
export default function TransactionModal({ tx, defaultType = 'expense', onClose, onSaved }) {
  const [form, setForm] = useState({
    type: tx?.type || defaultType,
    title: tx?.title || '',
    amount: tx?.amount || '',
    category: tx?.category || CATEGORIES[tx?.type || defaultType][0],
    date: toInputDate(tx?.date),
    note: tx?.note || '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const switchType = (type) => setForm((f) => ({ ...f, type, category: CATEGORIES[type][0] }));

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (tx) await api.put(`/transactions/${tx._id}`, form);
      else await api.post('/transactions', form);
      onSaved();
      onClose();
    } catch (err) {
      setError(errMsg(err));
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" onClick={onClose}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="card w-full max-w-md space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">{tx ? 'Edit transaction' : 'Add transaction'}</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="text-slate-400 hover:text-white"><X size={20} /></button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {['expense', 'income'].map((t) => (
            <button key={t} type="button" onClick={() => switchType(t)}
              className={`btn capitalize ${form.type === t ? (t === 'income' ? 'bg-gain text-ink-950' : 'bg-loss text-ink-950') : 'btn-ghost'}`}>{t}</button>
          ))}
        </div>

        <div><label>Title</label><input required value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Weekly groceries" /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label>Amount (₹)</label><input required type="number" min="1" step="0.01" value={form.amount} onChange={(e) => set('amount', e.target.value)} /></div>
          <div><label>Date</label><input required type="date" value={form.date} onChange={(e) => set('date', e.target.value)} /></div>
        </div>
        <div>
          <label>Category</label>
          <select value={form.category} onChange={(e) => set('category', e.target.value)}>
            {CATEGORIES[form.type].map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div><label>Note (optional)</label><input value={form.note} onChange={(e) => set('note', e.target.value)} /></div>

        {error && <p className="text-sm text-loss">{error}</p>}
        <button disabled={saving} className="btn-primary w-full">{saving ? 'Saving…' : tx ? 'Save changes' : 'Add transaction'}</button>
      </form>
    </div>
  );
}
