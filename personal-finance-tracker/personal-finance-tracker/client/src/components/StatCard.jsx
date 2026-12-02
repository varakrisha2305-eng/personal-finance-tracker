export default function StatCard({ icon: Icon, label, value, hint, tone = 'brand' }) {
  const tones = { brand: 'text-brand-soft bg-brand/15', gain: 'text-gain bg-gain/15', loss: 'text-loss bg-loss/15', gold: 'text-gold bg-gold/15' };
  return (
    <div className="card flex items-center gap-4">
      <div className={`h-11 w-11 rounded-xl grid place-items-center ${tones[tone]}`}><Icon size={20} /></div>
      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="text-xl font-bold text-white truncate">{value}</p>
        {hint && <p className="text-xs text-slate-500">{hint}</p>}
      </div>
    </div>
  );
}
