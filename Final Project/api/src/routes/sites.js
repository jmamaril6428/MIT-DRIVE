import { Router } from 'express';
import { validateSite, sanitizeSite, slugify, sortSites, filterSites } from '../../../shared/heritage-core.js';
import { requireRole } from '../middleware/auth.js';
import { store } from '../store.js';

const router = Router();

// GET /sites?q=&category=  (public)
router.get('/', (req, res) => {
  const sites = filterSites(store.all(), { query: req.query.q || '', category: req.query.category || '' });
  res.json({ sites: sortSites(sites), count: sites.length });
});

// GET /sites/:slug  (public)
router.get('/:slug', (req, res) => {
  const site = store.get(req.params.slug);
  if (!site) return res.status(404).json({ error: 'Heritage site not found.' });
  return res.json({ site });
});

// POST /sites  (JWT + admin)
router.post('/', requireRole('admin'), (req, res) => {
  const errors = validateSite(req.body);
  if (errors.length) return res.status(422).json({ error: 'Validation failed.', details: errors });
  const slug = slugify(req.body.name);
  if (!slug) return res.status(422).json({ error: 'Validation failed.', details: ['name must contain letters or digits.'] });
  if (store.get(slug)) return res.status(409).json({ error: `A site with slug "${slug}" already exists.` });
  const site = store.create({ tags: [], visitorTip: '', image: '', imageAlt: '', imageCredit: null, ...sanitizeSite(req.body), slug, visits: 0 });
  return res.status(201).location(`/sites/${slug}`).json({ site });
});

// PUT /sites/:slug  (JWT + admin) — partial update; the slug is immutable
router.put('/:slug', requireRole('admin'), (req, res) => {
  if (!store.get(req.params.slug)) return res.status(404).json({ error: 'Heritage site not found.' });
  const errors = validateSite(req.body, { partial: true });
  if (errors.length) return res.status(422).json({ error: 'Validation failed.', details: errors });
  return res.json({ site: store.update(req.params.slug, sanitizeSite(req.body)) });
});

// DELETE /sites/:slug  (JWT + admin)
router.delete('/:slug', requireRole('admin'), (req, res) => {
  if (!store.remove(req.params.slug)) return res.status(404).json({ error: 'Heritage site not found.' });
  return res.status(204).end();
});

export default router;
