import { Router } from 'express';
import Transaction from '../models/Transaction.js';
import protect from '../middleware/auth.js';

const router = Router();
router.use(protect);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Date range for daily / weekly / monthly / yearly (server local time)
function getRange(period = 'monthly') {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();
  switch (period) {
    case 'daily':
      return [new Date(y, m, d), new Date(y, m, d + 1)];
    case 'weekly':
      return [new Date(y, m, d - now.getDay()), new Date(y, m, d - now.getDay() + 7)];
    case 'yearly':
      return [new Date(y, 0, 1), new Date(y + 1, 0, 1)];
    default:
      return [new Date(y, m, 1), new Date(y, m + 1, 1)];
  }
}

function buildTrend(period, txs) {
  const now = new Date();
  let labels;
  let bucket;
  if (period === 'daily') {
    labels = Array.from({ length: 24 }, (_, h) => `${h}:00`);
    bucket = (dt) => dt.getHours();
  } else if (period === 'weekly') {
    labels = DAYS;
    bucket = (dt) => dt.getDay();
  } else if (period === 'yearly') {
    labels = MONTHS;
    bucket = (dt) => dt.getMonth();
  } else {
    const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    labels = Array.from({ length: days }, (_, i) => String(i + 1));
    bucket = (dt) => dt.getDate() - 1;
  }
  const trend = labels.map((label) => ({ label, income: 0, expense: 0 }));
  txs.forEach((t) => {
    const b = trend[bucket(new Date(t.date))];
    if (b) b[t.type] += t.amount;
  });
  return trend;
}

const group = (txs, type) => {
  const map = {};
  txs.filter((t) => t.type === type).forEach((t) => (map[t.category] = (map[t.category] || 0) + t.amount));
  return map;
};

// GET /api/transactions/summary?period=monthly
router.get('/summary', async (req, res) => {
  try {
    const period = req.query.period || 'monthly';
    const [start, end] = getRange(period);
    const txs = await Transaction.find({ user: req.user._id, date: { $gte: start, $lt: end } }).lean();

    const income = txs.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = txs.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    const categories = Object.entries(group(txs, 'expense'))
      .map(([name, value]) => ({ name, value, percent: expense ? Math.round((value / expense) * 100) : 0 }))
      .sort((a, b) => b.value - a.value);
    const incomeCategories = Object.entries(group(txs, 'income'))
      .map(([name, value]) => ({ name, value, percent: income ? Math.round((value / income) * 100) : 0 }))
      .sort((a, b) => b.value - a.value);

    res.json({
      period,
      income,
      expense,
      balance: income - expense,
      savingsRate: income ? Math.round(((income - expense) / income) * 100) : 0,
      count: txs.length,
      incomeCount: txs.filter((t) => t.type === 'income').length,
      expenseCount: txs.filter((t) => t.type === 'expense').length,
      categories,
      incomeCategories,
      trend: buildTrend(period, txs),
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// GET /api/transactions?period=weekly&type=expense
router.get('/', async (req, res) => {
  try {
    const { period, type } = req.query;
    const filter = { user: req.user._id };
    if (type) filter.type = type;
    if (period) {
      const [start, end] = getRange(period);
      filter.date = { $gte: start, $lt: end };
    }
    res.json(await Transaction.find(filter).sort({ date: -1, createdAt: -1 }));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { type, title, amount, category, date, note } = req.body;
    if (!type || !title || !amount || !category)
      return res.status(400).json({ message: 'Type, title, amount and category are required' });
    const tx = await Transaction.create({
      user: req.user._id, type, title, amount: Number(amount), category, note,
      date: date ? new Date(date) : new Date(),
    });
    res.status(201).json(tx);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const tx = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    const { type, title, amount, category, date, note } = req.body;
    if (type) tx.type = type;
    if (title) tx.title = title;
    if (amount) tx.amount = Number(amount);
    if (category) tx.category = category;
    if (date) tx.date = new Date(date);
    if (note !== undefined) tx.note = note;
    await tx.save();
    res.json(tx);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const tx = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ message: 'Deleted', id: tx._id });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
