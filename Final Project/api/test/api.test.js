import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { store } from '../src/store.js';
import { validateSite, filterSites, summarize, forecastVisits, slugify } from '../../shared/heritage-core.js';

let app;
beforeEach(() => { store.reset(); app = createApp(); });

async function login(agent = app) {
  const res = await request(agent).post('/auth/login').send({ username: 'admin', password: 'PanHeritage2026!' });
  assert.equal(res.status, 200);
  return res.body;
}

test('GET /health is public', async () => {
  const res = await request(app).get('/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
});

test('GET /sites lists the three Pangasinan sites publicly', async () => {
  const res = await request(app).get('/sites');
  assert.equal(res.status, 200);
  assert.deepEqual(res.body.sites.map((s) => s.slug).sort(), ['balungao-hot-springs', 'cape-bolinao-lighthouse', 'hundred-islands']);
});

test('GET /sites supports search and category filter', async () => {
  const res = await request(app).get('/sites?q=bolinao');
  assert.equal(res.body.count, 1);
  const res2 = await request(app).get('/sites?category=wellness');
  assert.equal(res2.body.sites[0].slug, 'balungao-hot-springs');
});

test('GET /sites/:slug returns one site or 404', async () => {
  assert.equal((await request(app).get('/sites/hundred-islands')).body.site.location, 'Alaminos City');
  assert.equal((await request(app).get('/sites/nope')).status, 404);
});

test('security headers are set by helmet', async () => {
  const res = await request(app).get('/sites');
  assert.equal(res.headers['x-content-type-options'], 'nosniff');
  assert.ok(res.headers['content-security-policy']);
  assert.equal(res.headers['x-powered-by'], undefined);
});

test('CORS allows the dashboard origin and rejects unknown origins', async () => {
  const ok = await request(app).get('/sites').set('Origin', 'http://localhost:3000');
  assert.equal(ok.headers['access-control-allow-origin'], 'http://localhost:3000');
  const bad = await request(app).get('/sites').set('Origin', 'https://evil.example');
  assert.equal(bad.headers['access-control-allow-origin'], undefined);
});

test('login rejects wrong password and returns tokens for the demo admin', async () => {
  assert.equal((await request(app).post('/auth/login').send({ username: 'admin', password: 'wrong' })).status, 401);
  assert.equal((await request(app).post('/auth/login').send({})).status, 400);
  const body = await login();
  assert.ok(body.accessToken && body.refreshToken);
  assert.equal(body.expiresIn, 3600);
});

test('zero-trust: writes and analytics require a valid token', async () => {
  assert.equal((await request(app).post('/sites').send({})).status, 401);
  assert.equal((await request(app).put('/sites/hundred-islands').send({ summary: 'x' })).status, 401);
  assert.equal((await request(app).delete('/sites/hundred-islands')).status, 401);
  assert.equal((await request(app).get('/analytics/summary')).status, 401);
  assert.equal((await request(app).get('/analytics/summary').set('Authorization', 'Bearer not-a-jwt')).status, 401);
  assert.equal((await request(app).get('/unknown-route')).status, 401, 'unlisted routes are private by default');
});

test('a refresh token cannot be used as an access token', async () => {
  const { refreshToken } = await login();
  assert.equal((await request(app).get('/analytics/summary').set('Authorization', `Bearer ${refreshToken}`)).status, 401);
});

test('POST /auth/refresh issues a new access token', async () => {
  const { refreshToken } = await login();
  const res = await request(app).post('/auth/refresh').send({ refreshToken });
  assert.equal(res.status, 200);
  assert.ok(res.body.accessToken);
  assert.equal((await request(app).post('/auth/refresh').send({ refreshToken: 'bad' })).status, 401);
});

test('authenticated CRUD lifecycle', async () => {
  const { accessToken } = await login();
  const auth = { Authorization: `Bearer ${accessToken}` };
  const created = await request(app).post('/sites').set(auth).send({
    name: 'Manaoag Church', location: 'Manaoag', category: 'culture',
    summary: 'Minor basilica and pilgrimage church.', description: 'Shrine of Our Lady of Manaoag.', tags: ['Culture']
  });
  assert.equal(created.status, 201);
  assert.equal(created.body.site.slug, 'manaoag-church');
  assert.equal((await request(app).post('/sites').set(auth).send({ ...created.body.site, slug: undefined })).status, 422);

  const updated = await request(app).put('/sites/manaoag-church').set(auth).send({ summary: 'Updated summary.' });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.site.summary, 'Updated summary.');
  assert.equal((await request(app).put('/sites/manaoag-church').set(auth).send({ category: 'beach' })).status, 422);

  assert.equal((await request(app).delete('/sites/manaoag-church').set(auth)).status, 204);
  assert.equal((await request(app).get('/sites/manaoag-church')).status, 404);
});

test('analytics summary includes counts and a forecast', async () => {
  const { accessToken } = await login();
  const res = await request(app).get('/analytics/summary').set('Authorization', `Bearer ${accessToken}`);
  assert.equal(res.status, 200);
  assert.equal(res.body.sitesCount, 3);
  assert.equal(res.body.totalVisits, 1284 + 947 + 612);
  assert.equal(res.body.forecastNext4Weeks.length, 4);
  assert.ok(res.body.lastUpdated);
});

test('auth tier rate limit returns 429 after 10 attempts', async () => {
  let last;
  for (let i = 0; i < 11; i++) last = await request(app).post('/auth/login').send({ username: 'admin', password: 'wrong' });
  assert.equal(last.status, 429);
  assert.ok(last.headers['ratelimit-policy'] || last.headers['ratelimit']);
});

test('shared core: validation, slug, filter, summary, forecast', () => {
  assert.deepEqual(validateSite({ name: 'A', location: 'B', category: 'nature', summary: 'C', description: 'D' }), []);
  assert.ok(validateSite({ name: '' }).length > 0);
  assert.ok(validateSite({ hacker: true }, { partial: true })[0].startsWith('Unknown field'));
  assert.equal(slugify('Cape Bolinao Lighthouse'), 'cape-bolinao-lighthouse');
  const sites = store.all();
  assert.equal(filterSites(sites, { query: 'alaminos' }).length, 1);
  assert.equal(summarize(sites).mostVisited, 'hundred-islands');
  assert.deepEqual(forecastVisits([10, 20, 30], 2), [40, 50]);
});
