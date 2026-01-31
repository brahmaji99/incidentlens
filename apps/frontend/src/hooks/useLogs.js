import { useState } from 'react';
import { api } from '../api/client';
import { buildMockLogs, paginate, buildMockIncidents } from '../mocks/helpers';

// 👇 Turn mock mode ON while backend is not ready
const useMock = false;
const DEFAULT_PAGE_SIZE = 30;

export function useLogs(incidentId) {
  const [logs, setLogs] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, pages: 1, pageSize: DEFAULT_PAGE_SIZE });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [level, setLevel] = useState('all');

  async function refresh({ page = 1, pageSize = DEFAULT_PAGE_SIZE } = {}) {
    setLoading(true);
    setError('');
    try {
      if (useMock) {
        // Build incidents first so logs can reference valid incidentIds
        const incs = buildMockIncidents(150);
        let data = buildMockLogs(300, incs);

        if (incidentId) data = data.filter((l) => l.incidentId === incidentId);
        if (level !== 'all') data = data.filter((l) => l.level === level);

        const { rows, meta } = paginate(data, page, pageSize);
        setLogs(rows);
        setMeta(meta);
      } else {
        // Real API (later)
        const { data } = await api.get('/logs', {
          params: { page, pageSize, incidentId, level }
        });
        setLogs(data.rows || data);
        setMeta(data.meta || { total: data.length, page, pages: 1, pageSize });
      }
    } catch (e) {
      console.error('useLogs refresh error:', e);
      setError('Failed to load logs');
    } finally {
      setLoading(false);
    }
  }

  // 👇 IMPORTANT: make sure to return the object
  return { logs, meta, loading, error, level, setLevel, refresh };
}