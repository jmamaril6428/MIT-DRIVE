import { Router } from 'express';
import { buildAnalytics } from '../../../shared/heritage-core.js';
import { store } from '../store.js';

const router = Router();

// GET /analytics/summary  (JWT required by the zero-trust gate).
// The payload (totals, per-category counts, synthetic weekly views and the
// linear-trend forecast) is built by the shared core, so the web demo mode
// produces exactly the same shape without a server.
router.get('/summary', (_req, res) => {
  res.json(buildAnalytics(store.all()));
});

export default router;
