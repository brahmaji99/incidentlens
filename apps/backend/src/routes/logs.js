import { Router } from 'express';
import { clamp, paginate } from '../lib/paginate.js';
import { insertLog, queryLogs } from '../lib/mockStore.js';

const router = Router();

router.get('/logs', async (req, res) => {
  try {
    const page = clamp(parseInt(req.query.page || '1', 10) || 1, 1, 999999);
    const pageSize = clamp(parseInt(req.query.pageSize || '30', 10) || 30, 1, 200);
    const incidentId = (req.query.incidentId || '').toString().trim();
    const level = (req.query.level || 'all').toString();
    const sort = (req.query.sort || 'desc').toString().toLowerCase() === 'asc' ? 'asc' : 'desc';

    const { rows: filtered, total } = queryLogs({ page, pageSize, incidentId, level, sort });
    const { rows, meta } = paginate(filtered, page, pageSize);
    res.json({ rows, meta: { ...meta, total } });
  } catch (e) {
    console.error('GET /logs error', e);
    res.status(500).json({ error: 'Failed to fetch logs' });
  }
});

router.post('/logs', async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.level || !body.message) {
      return res.status(400).json({ error: 'level and message are required' });
    }
    if (!['INFO','WARN','ERROR'].includes(body.level)) {
      return res.status(400).json({ error: 'level must be INFO|WARN|ERROR' });
    }

    const created = insertLog({
      incidentId: body.incidentId,
      level: body.level,
      message: body.message,
      timestamp: body.timestamp
    });

    res.status(201).json(created);
  } catch (e) {
    console.error('POST /logs error', e);
    res.status(500).json({ error: 'Failed to create log' });
  }
});

export default router;