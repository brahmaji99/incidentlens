import { useState } from 'react';
import { api } from '../api/client';

export default function IncidentForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [severity, setSeverity] = useState('P3');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api.post('/incidents', { title, severity, description, status: 'open' });
      setTitle(''); setDescription(''); setSeverity('P3');
      onCreated?.();
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to create incident');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
      <h3>Create Incident</h3>
      <input required placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
        <option value="P1">P1</option>
        <option value="P2">P2</option>
        <option value="P3">P3</option>
      </select>
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <button type="submit" disabled={busy}>{busy ? 'Creating...' : 'Create'}</button>
      {error && <small style={{ color: 'crimson' }}>{error}</small>}
    </form>
  );
}