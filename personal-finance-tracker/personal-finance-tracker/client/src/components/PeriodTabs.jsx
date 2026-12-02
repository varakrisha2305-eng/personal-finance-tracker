import { PERIODS } from '../utils';

export default function PeriodTabs({ value, onChange }) {
  return (
    <div className="inline-flex bg-ink-800 border border-ink-700 rounded-xl p-1">
      {PERIODS.map((p) => (
        <button key={p.key} onClick={() => onChange(p.key)}
          className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-colors ${value === p.key ? 'bg-brand text-white' : 'text-slate-400 hover:text-white'}`}>
          {p.label}
        </button>
      ))}
    </div>
  );
}
