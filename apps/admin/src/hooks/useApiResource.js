import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api.js';

export function useApiResource(path) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get(path);
      setItems(data.items ?? data.latestOrders ?? []);
      return data;
    } catch (err) {
      setError(err.response?.data?.message ?? err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    load();
  }, [load]);

  return { items, setItems, loading, error, reload: load };
}
