import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from 'lucide-react';
import { fmtDate, inr } from '../utils';

export default function TransactionList({ items, onEdit, onDelete, emptyText = 'No transactions in this period yet.' }) {
  if (!items.length) return <p className="text-sm text-slate-500 py-10 text-center">{emptyText}</p>;
  return (
    <ul className="divide-y divide-ink-700">
      {items.map((t) => {
        const income = t.type === 'income';
        return (
          <li key={t._id} className="flex items-center gap-3 py-3">
            <div className={`h-10 w-10 rounded-xl grid place-items-center shrink-0 ${income ? 'bg-gain/15 text-gain' : 'bg-loss/15 text-loss'}`}>
              {income ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-white truncate">{t.title}</p>
              <p className="text-xs text-slate-500">{fmtDate(t.date)} · {t.category}{t.note ? ` · ${t.note}` : ''}</p>
            </div>
            <p className={`font-bold ${income ? 'text-gain' : 'text-loss'}`}>{income ? '+' : '-'}{inr(t.amount)}</p>
            <div className="flex gap-1">
              <button aria-label="Edit" onClick={() => onEdit(t)} className="p-2 rounded-lg text-slate-400 hover:bg-ink-700 hover:text-white"><Pencil size={15} /></button>
              <button aria-label="Delete" onClick={() => onDelete(t)} className="p-2 rounded-lg text-slate-400 hover:bg-loss/15 hover:text-loss"><Trash2 size={15} /></button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
