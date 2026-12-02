import { inr } from '../utils';

// Half-circle gauge drawn with SVG, updates whenever percent changes
export default function Gauge({ label, amount, percent, color }) {
  const pct = Math.max(0, Math.min(100, percent));
  return (
    <div className="card text-center">
      <p className="text-sm font-semibold" style={{ color }}>{label}</p>
      <svg viewBox="0 0 120 70" className="w-40 mx-auto mt-2">
        <path d="M 10 62 A 50 50 0 0 1 110 62" pathLength="100" fill="none" stroke="#1e2847" strokeWidth="12" strokeLinecap="round" />
        <path d="M 10 62 A 50 50 0 0 1 110 62" pathLength="100" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"
          strokeDasharray={`${pct} 100`} style={{ transition: 'stroke-dasharray .6s ease' }} />
      </svg>
      <p className="text-xl font-bold text-white -mt-1">{inr(amount)}</p>
      <p className="text-xs text-slate-500">{Math.round(pct)}%</p>
    </div>
  );
}
