import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';

import health from './routes/health.js';
import incidents from './routes/incidents.js';
import logs from './routes/logs.js';

export function createServer() {
  const app = express();

  const allowedOrigin = process.env.CORS_ORIGIN || '*';
  app.use(cors({ origin: allowedOrigin }));

  app.use(express.json({ limit: '1mb' }));
  app.use(pinoHttp());

  app.get('/', (_req, res) => res.json({ name: 'IncidentLens API (mock)' }));

  app.use(health);
  app.use(incidents);
  app.use(logs);

  // Not found
  app.use((req, res) => res.status(404).json({ error: 'Not found', path: req.path }));

  return app;
}