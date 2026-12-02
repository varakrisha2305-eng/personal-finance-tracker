import { useCallback, useEffect, useState } from 'react';
import api from '../api';

// Loads summary (for charts/cards) + transaction list for a period.
// Call reload() after any add / edit / delete and every chart updates itself.
export default function useFinance(period, type) {
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    try {
      const [s, t] = await Promise.all([
        api.get('/transactions/summary', { params: { period } }),
        api.get('/transactions', { params: { period, type } }),
      ]);
      setSummary(s.data);
      setTransactions(t.data);
      setError('');
    } catch (e) {
      setError(e.response?.data?.message || 'Could not load data');
    } finally {
      setLoading(false);
    }
  }, [period, type]);

  useEffect(() => { setLoading(true); reload(); }, [reload]);

  return { summary, transactions, loading, error, reload };
}
