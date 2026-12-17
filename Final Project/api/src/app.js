import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { config } from './config.js';
import { createGeneralLimiter, createAuthLimiter } from './middleware/rateLimit.js';
import { zeroTrustGate } from './middleware/auth.js';
import authRoutes from './routes/auth.js';
import siteRoutes from './routes/sites.js';
import analyticsRoutes from './routes/analytics.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1); // correct client IP for rate limiting behind one proxy/CDN hop

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } })); // photos are loaded by the clients
  app.use(cors({
    origin(origin, cb) {
      // Native mobile apps and curl send no Origin header; browsers must match the allowlist.
      if (!origin || config.corsOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600
  }));
  app.use(express.json({ limit: '50kb' }));
  app.use(createGeneralLimiter());
  app.use('/auth', createAuthLimiter());
  app.use(zeroTrustGate);

  app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'panheritage-api' }));
  app.use('/photos', express.static(fileURLToPath(new URL('../public/photos', import.meta.url)), { maxAge: '7d', immutable: true }));
  app.use('/auth', authRoutes);
  app.use('/sites', siteRoutes);
  app.use('/analytics', analyticsRoutes);

  app.use((_req, res) => res.status(404).json({ error: 'Not found.' }));
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Malformed JSON body.' });
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request body too large.' });
    console.error(err);
    return res.status(500).json({ error: 'Internal server error.' });
  });
  return app;
}
