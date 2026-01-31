import { useState } from 'react';
import { api } from '../api/client';
import { buildMockIncidents, paginate, searchIncidents, sortByDate } from '../mocks/helpers';

const useMock = false;            // 👈 turn ON mock mode here
const DEFAULT_PAGE_SIZE = 20;

export function useIncidents() {
  const [incidents, setIncidents] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, pages: 1, pageSize: DEFAULT_PAGE_SIZE });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [severity, setSeverity] = useState('all');
  const [status, setStatus] = useState('all');
  const [sortDir, setSortDir] = useState('desc');

  async function refresh({ page = 1, pageSize = DEFAULT_PAGE_SIZE, q = query } = {}) {
    setLoading(true); setError('');
    try {
      if (useMock) {
        let data = buildMockIncidents(150);
        if (severity !== 'all') data = data.filter((d) => d.severity === severity);
        if (status !== 'all') data = data.filter((d) => d.status === status);
        data = searchIncidents(data, q);
        data = sortByDate(data, 'createdAt', sortDir);
        const { rows, meta } = paginate(data, page, pageSize);
        setIncidents(rows);
        setMeta(meta);
      } else {
        // Real backend (later): support query params ?page=&pageSize=&q=&severity=&status=&sort=
        const { data } = await api.get('/incidents', { params: { page, pageSize, q, severity, status, sort: sortDir } });
        setIncidents(data.rows || data);
        setMeta(data.meta || { total: data.length, page, pages: 1, pageSize });
      }
    } catch (e) {
      setError('Failed to load incidents');
    } finally {
      setLoading(false);
    }
  }

  return {
    incidents, meta, loading, error,
    query, setQuery,
    severity, setSeverity,
    status, setStatus,
    sortDir, setSortDir,
    refresh
  };
}