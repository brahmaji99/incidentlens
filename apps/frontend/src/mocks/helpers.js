import seedIncidents from './incidents.json';
import seedLogs from './logs.json';

// Utility: repeat seed data to reach target size with variations
export function fanOut(list, target = 120, mutate = (x, _i) => x) {
  const out = [];
  let i = 0;
  while (out.length < target) {
    const base = list[i % list.length];
    const copy = JSON.parse(JSON.stringify(base));
    out.push(mutate(copy, out.length));
    i++;
  }
  return out;
}

// Slightly vary timestamps and IDs to look realistic
function addVarianceToDate(iso, minutesSkew) {
  const d = new Date(iso);
  d.setMinutes(d.getMinutes() + minutesSkew);
  return d.toISOString();
}

export function buildMockIncidents(total = 150) {
  const severities = ['P1', 'P2', 'P3'];
  const statuses = ['open', 'ack', 'resolved'];
  return fanOut(seedIncidents, total, (it, i) => {
    it.id = `inc_${String(1000 + i)}`;
    it.severity = severities[i % severities.length];
    it.status = statuses[(i + 1) % statuses.length];
    it.createdAt = addVarianceToDate(it.createdAt || new Date().toISOString(), -i * 7);
    if (i % 7 === 0) it.source = 'api';
    if (i % 11 === 0) it.source = 'worker';
    return it;
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function buildMockLogs(total = 300, bindToIncidents = []) {
  const levels = ['INFO', 'WARN', 'ERROR'];
  const base = fanOut(seedLogs, total, (it, i) => {
    it.id = `log_${String(2000 + i)}`;
    const inc = bindToIncidents[i % (bindToIncidents.length || 1)];
    it.incidentId = inc ? inc.id : it.incidentId || 'inc_0001';
    it.level = levels[i % levels.length];
    it.timestamp = addVarianceToDate(it.timestamp || new Date().toISOString(), -i * 2);
    return it;
  });
  return base.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

export function paginate(array, page = 1, pageSize = 20) {
  const total = array.length;
  const pages = Math.ceil(total / pageSize) || 1;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return { rows: array.slice(start, end), meta: { total, page, pages, pageSize } };
}

export function searchIncidents(rows, q) {
  if (!q) return rows;
  const s = q.toLowerCase();
  return rows.filter(
    (r) =>
      r.title.toLowerCase().includes(s) ||
      (r.description || '').toLowerCase().includes(s) ||
      (r.source || '').toLowerCase().includes(s) ||
      r.id.toLowerCase().includes(s)
  );
}

export function sortByDate(rows, key = 'createdAt', dir = 'desc') {
  const s = [...rows].sort((a, b) => new Date(a[key]) - new Date(b[key]));
  return dir === 'desc' ? s.reverse() : s;
}