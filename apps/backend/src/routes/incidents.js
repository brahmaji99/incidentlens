import { Router } from 'express';
import { clamp, paginate } from '../lib/paginate.js';
import { insertIncident, queryIncidents } from '../lib/mockStore.js';

const router = Router();

router.get('/incidents', async (req, res) => {
  try {
    const page = clamp(parseInt(req.query.page || '1', 10) || 1, 1, 999999);
    const pageSize = clamp(parseInt(req.query.pageSize || '20', 10) || 20, 1, 100);
    const q = (req.query.q || '').toString().trim();
    const severity = (req.query.severity || 'all').toString();
    const status = (req.query.status || 'all').toString();
    const sort = (req.query.sort || 'desc').toString().toLowerCase() === 'asc' ? 'asc' : 'desc';

    const { rows: filtered, total } = queryIncidents({ page, pageSize, q, severity, status, sort });
    const { rows, meta } = paginate(filtered, page, pageSize);
    res.json({ rows, meta: { ...meta, total } });
  } catch (e) {
    console.error('GET /incidents error', e);
    res.status(500).json({ error: 'Failed to fetch incidents' });
  }
});

router.post('/incidents', async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.title || !body.severity) {
      return res.status(400).json({ error: 'title and severity are required' });
    }
    if (!['P1','P2','P3'].includes(body.severity)) {
      return res.status(400).json({ error: 'severity must be P1|P2|P3' });
    }
    const status = body.status || 'open';
    if (!['open','ack','resolved'].includes(status)) {
      return res.status(400).json({ error: 'invalid status' });
    }

    const created = insertIncident({
      title: body.title,
      severity: body.severity,
      status,
      description: body.description,
      source: body.source
    });

    res.status(201).json(created);
  } catch (e) {
    console.error('POST /incidents error', e);
    res.status(500).json({ error: 'Failed to create incident' });
  }
});

export default router;