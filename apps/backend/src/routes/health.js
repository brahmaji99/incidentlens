import { Router } from 'express';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ ok: true, mode: 'mock', now: new Date().toISOString() });
});

export default router;