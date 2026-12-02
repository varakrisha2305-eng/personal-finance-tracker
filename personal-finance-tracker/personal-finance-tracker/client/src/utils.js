export const inr = (n = 0) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

export const toInputDate = (d = new Date()) => {
  const x = new Date(d);
  x.setMinutes(x.getMinutes() - x.getTimezoneOffset());
  return x.toISOString().slice(0, 10);
};

export const CATEGORIES = {
  expense: ['Housing', 'Food', 'Transport', 'Shopping', 'Utilities', 'Entertainment', 'Healthcare', 'Education', 'Other'],
  income: ['Salary', 'Freelance', 'Business', 'Investments', 'Gift', 'Other'],
};

export const PALETTE = ['#7c6cff', '#34d399', '#fb7185', '#fbbf24', '#38bdf8', '#f472b6', '#a3e635', '#fb923c', '#94a3b8'];

export const PERIODS = [
  { key: 'daily', label: 'Daily', text: 'Today' },
  { key: 'weekly', label: 'Weekly', text: 'This week' },
  { key: 'monthly', label: 'Monthly', text: 'This month' },
  { key: 'yearly', label: 'Yearly', text: 'This year' },
];
