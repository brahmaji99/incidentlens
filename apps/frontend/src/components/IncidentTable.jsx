export default function IncidentTable({ rows = [], loading, error }) {
  const sevColor = (s) => (s === 'P1' ? '#b91c1c' : s === 'P2' ? '#b45309' : '#065f46');

  return (
    <div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <h3>Recent Incidents</h3>
        {loading && <small>Loading...</small>}
        {error && <small style={{ color: 'crimson' }}>{error}</small>}
      </div>
      <table border={1} cellPadding={6} style={{ marginTop: 8, minWidth: 800 }}>
        <thead>
          <tr>
            <th>ID</th><th>Title</th><th>Severity</th><th>Status</th><th>Source</th><th>Created</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.id?.slice(0, 8) ?? '—'}</td>
              <td>{r.title}</td>
              <td><span style={{ color: 'white', background: sevColor(r.severity), padding: '2px 6px', borderRadius: 6 }}>{r.severity}</span></td>
              <td>{r.status}</td>
              <td>{r.source || '—'}</td>
              <td>{r.createdAt ? new Date(r.createdAt).toLocaleString() : '—'}</td>
            </tr>
          ))}
          {!rows.length && !loading && (
            <tr><td colSpan={6} style={{ textAlign: 'center' }}>No incidents</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}