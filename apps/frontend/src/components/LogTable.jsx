const levelColor = (lvl) => (lvl === 'ERROR' ? '#b91c1c' : lvl === 'WARN' ? '#b45309' : '#1d4ed8');

export default function LogTable({ rows = [], loading, error }) {
  return (
    <div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <h3>Recent Logs</h3>
        {loading && <small>Loading...</small>}
        {error && <small style={{ color: 'crimson' }}>{error}</small>}
      </div>
      <table border={1} cellPadding={6} style={{ marginTop: 8, minWidth: 900 }}>
        <thead>
          <tr>
            <th>ID</th><th>Incident</th><th>Level</th><th>Message</th><th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((l) => (
            <tr key={l.id}>
              <td>{l.id?.slice(0, 8) ?? '—'}</td>
              <td>{l.incidentId?.slice(0, 8) ?? '—'}</td>
              <td><span style={{ color: 'white', background: levelColor(l.level), padding: '2px 6px', borderRadius: 6 }}>{l.level}</span></td>
              <td>{l.message}</td>
              <td>{l.timestamp ? new Date(l.timestamp).toLocaleString() : '—'}</td>
            </tr>
          ))}
          {!rows.length && !loading && (
            <tr><td colSpan={5} style={{ textAlign: 'center' }}>No logs</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}