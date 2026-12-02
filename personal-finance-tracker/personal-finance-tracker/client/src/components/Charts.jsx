import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { inr, PALETTE } from '../utils';

const tip = { background: '#0f1629', border: '1px solid #2a3659', borderRadius: 12, fontSize: 12 };
const axis = { stroke: '#64748b', fontSize: 11, tickLine: false, axisLine: false };
const short = (n) => (n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n >= 1000 ? `₹${(n / 1000).toFixed(0)}k` : `₹${n}`);

export function TrendChart({ data, show = 'both' }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -8, bottom: 0 }}>
        <defs>
          <linearGradient id="gIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#34d399" stopOpacity={0.4} /><stop offset="100%" stopColor="#34d399" stopOpacity={0} /></linearGradient>
          <linearGradient id="gEx" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fb7185" stopOpacity={0.4} /><stop offset="100%" stopColor="#fb7185" stopOpacity={0} /></linearGradient>
        </defs>
        <CartesianGrid stroke="#1e2847" vertical={false} />
        <XAxis dataKey="label" {...axis} interval="preserveStartEnd" />
        <YAxis {...axis} tickFormatter={short} />
        <Tooltip contentStyle={tip} formatter={(v) => inr(v)} />
        {show !== 'expense' && <Area type="monotone" dataKey="income" name="Income" stroke="#34d399" strokeWidth={2.5} fill="url(#gIn)" />}
        {show !== 'income' && <Area type="monotone" dataKey="expense" name="Expense" stroke="#fb7185" strokeWidth={2.5} fill="url(#gEx)" />}
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function BarTrend({ data, dataKey, color }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 10, right: 8, left: -8, bottom: 0 }}>
        <CartesianGrid stroke="#1e2847" vertical={false} />
        <XAxis dataKey="label" {...axis} interval="preserveStartEnd" />
        <YAxis {...axis} tickFormatter={short} />
        <Tooltip contentStyle={tip} formatter={(v) => inr(v)} cursor={{ fill: '#1e284755' }} />
        <Bar dataKey={dataKey} name={dataKey === 'income' ? 'Income' : 'Expense'} fill={color} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function Donut({ data, empty = 'No data for this period' }) {
  if (!data.length) return <p className="text-sm text-slate-500 py-16 text-center">{empty}</p>;
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={62} outerRadius={95} paddingAngle={3} stroke="none">
            {data.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
          </Pie>
          <Tooltip contentStyle={tip} formatter={(v) => inr(v)} />
        </PieChart>
      </ResponsiveContainer>
      <ul className="w-full sm:w-56 space-y-2 text-sm">
        {data.map((d, i) => (
          <li key={d.name} className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full" style={{ background: PALETTE[i % PALETTE.length] }} />{d.name}</span>
            <span className="text-slate-400">{d.percent}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
