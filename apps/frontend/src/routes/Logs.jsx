import { useEffect } from 'react';
import { useLogs } from '../hooks/useLogs';
import LogTable from '../components/LogTable';

export default function Logs() {
  const { logs, meta, loading, error, level, setLevel, refresh } = useLogs();

  useEffect(() => { refresh(); }, [level]);

  return (
    <section>
      <h2>Logs</h2>
      <div style={{ marginBottom: 12 }}>
        <select value={level} onChange={(e) => setLevel(e.target.value)} style={{ marginRight: 8 }}>
          <option value="all">Level: All</option>
          <option value="INFO">INFO</option>
          <option value="WARN">WARN</option>
          <option value="ERROR">ERROR</option>
        </select>
        <button onClick={() => refresh({ page: 1 })}>Refresh</button>
      </div>
      <LogTable rows={logs} loading={loading} error={error} />
      <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
        <button disabled={loading || meta.page <= 1} onClick={() => refresh({ page: meta.page - 1 })}>Prev</button>
        <span>Page {meta.page} / {meta.pages}</span>
        <button disabled={loading || meta.page >= meta.pages} onClick={() => refresh({ page: meta.page + 1 })}>Next</button>
      </div>
    </section>
  );
}