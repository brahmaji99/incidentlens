import { useEffect } from 'react';
import IncidentForm from '../components/IncidentForm';
import IncidentTable from '../components/IncidentTable';
import { useIncidents } from '../hooks/useIncidents';

export default function Incidents() {
  const {
    incidents, meta, loading, error,
    query, setQuery, severity, setSeverity, status, setStatus, sortDir, setSortDir,
    refresh
  } = useIncidents();

  useEffect(() => { refresh({ page: 1 }); }, [severity, status, sortDir]); // refresh on filter changes

  return (
    <section>
      <h2>Incidents</h2>
      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
        <div>
          <IncidentForm onCreated={() => refresh()} />
          <div style={{ marginTop: 16, padding: 12, border: '1px solid #eee', borderRadius: 8 }}>
            <h4>Filters</h4>
            <input
              placeholder="Search title/source/desc..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); }}
              onKeyDown={(e) => { if (e.key === 'Enter') refresh({ page: 1, q: e.target.value }); }}
              style={{ width: 280, marginRight: 8 }}
            />
            <select value={severity} onChange={(e) => setSeverity(e.target.value)} style={{ marginRight: 8 }}>
              <option value="all">Severity: All</option>
              <option value="P1">P1</option>
              <option value="P2">P2</option>
              <option value="P3">P3</option>
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ marginRight: 8 }}>
              <option value="all">Status: All</option>
              <option value="open">open</option>
              <option value="ack">ack</option>
              <option value="resolved">resolved</option>
            </select>
            <select value={sortDir} onChange={(e) => setSortDir(e.target.value)}>
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
            <button style={{ marginLeft: 8 }} onClick={() => refresh({ page: 1, q: query })}>
              Apply
            </button>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <IncidentTable rows={incidents} loading={loading} error={error} />
          <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
            <button disabled={loading || meta.page <= 1} onClick={() => refresh({ page: meta.page - 1 })}>Prev</button>
            <span>Page {meta.page} / {meta.pages}</span>
            <button disabled={loading || meta.page >= meta.pages} onClick={() => refresh({ page: meta.page + 1 })}>Next</button>
          </div>
        </div>
      </div>
    </section>
  );
}