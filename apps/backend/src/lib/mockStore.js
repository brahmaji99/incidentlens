// In-memory store & helpers (no DB yet)
const severities = ['P1', 'P2', 'P3'];
const statuses = ['open', 'ack', 'resolved'];
const levels = ['INFO', 'WARN', 'ERROR'];

function randFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function isoMinusMinutes(minutes = 0) {
  const d = new Date();
  d.setMinutes(d.getMinutes() - minutes);
  return d.toISOString();
}

function buildIncidents(count = 150) {
  const baseTitles = [
    'API Latency Spike', 'Database Connection Saturation', 'OpenSearch Indexing Delay',
    'ALB 5xx Surge', 'Worker Queue Backlog', 'Cache Miss Spike', 'Disk Space Warning',
    'GuardDuty Finding: Reconnaissance', 'Akamai Edge Errors', 'Secrets Rotation Due'
  ];
  const sources = ['api', 'aurora', 'ingestor', 'alb', 'worker', 'cache', 'ecs', 'security', 'cdn', 'secops'];

  const out = Array.from({ length: count }, (_, i) => {
    const id = `inc_${String(1000 + i)}`;
    return {
      id,
      title: baseTitles[i % baseTitles.length],
      severity: severities[i % severities.length],
      status: statuses[(i + 1) % statuses.length],
      description: 'Auto-generated mock incident for UI',
      source: sources[i % sources.length],
      createdAt: isoMinusMinutes(i * 7)
    };
  });

  // Newest first
  out.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return out;
}

function buildLogs(incidents, count = 300) {
  const messages = [
    'Timeout while calling /v1/orders',
    'P99 latency over service SLO',
    'Indexer batch retry scheduled',
    'ALB target 502 from ECS task',
    'Backlog drained below threshold',
    'GuardDuty recon detected external IP',
    'Edge POP error rate elevated',
    'Secret age exceeds rotation policy'
  ];

  const out = Array.from({ length: count }, (_, i) => {
    const inc = incidents[i % incidents.length];
    return {
      id: `log_${String(2000 + i)}`,
      incidentId: inc?.id,
      level: levels[i % levels.length],
      message: messages[i % messages.length],
      timestamp: isoMinusMinutes(i * 2)
    };
  });

  out.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  return out;
}

// ---- State ----
const INCIDENTS = buildIncidents(150);
const LOGS = buildLogs(INCIDENTS, 300);

// ---- Query/helpers used by routes ----
export function queryIncidents({ page, pageSize, q, severity, status, sort }) {
  let rows = INCIDENTS;

  if (q) {
    const s = q.toLowerCase();
    rows = rows.filter(
      (r) =>
        r.id.toLowerCase().includes(s) ||
        r.title.toLowerCase().includes(s) ||
        (r.description || '').toLowerCase().includes(s) ||
        (r.source || '').toLowerCase().includes(s)
    );
  }
  if (['P1', 'P2', 'P3'].includes(severity)) rows = rows.filter((r) => r.severity === severity);
  if (['open', 'ack', 'resolved'].includes(status)) rows = rows.filter((r) => r.status === status);

  if (sort === 'asc') {
    rows = [...rows].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else {
    rows = [...rows].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  return { rows, total: rows.length };
}

export function insertIncident({ title, severity, status, description, source }) {
  const id = `inc_${Math.random().toString(36).slice(2, 10)}`;
  const row = {
    id,
    title,
    severity,
    status: status || 'open',
    description: description || null,
    source: source || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  INCIDENTS.unshift(row); // put on top
  return row;
}

export function queryLogs({ page, pageSize, incidentId, level, sort }) {
  let rows = LOGS;
  if (incidentId) rows = rows.filter((l) => l.incidentId === incidentId);
  if (['INFO', 'WARN', 'ERROR'].includes(level)) rows = rows.filter((l) => l.level === level);

  if (sort === 'asc') {
    rows = [...rows].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  } else {
    rows = [...rows].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  return { rows, total: rows.length };
}

export function insertLog({ incidentId, level, message, timestamp }) {
  const id = `log_${Math.random().toString(36).slice(2, 10)}`;
  const row = {
    id,
    incidentId: incidentId || null,
    level,
    message,
    timestamp: timestamp ? new Date(timestamp).toISOString() : new Date().toISOString()
  };
  LOGS.unshift(row);
  return row;
}