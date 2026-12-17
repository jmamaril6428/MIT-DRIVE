// Unit tests for the business logic shared by the web dashboard and the mobile app.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  forecastVisits, buildAnalytics, applyLocalUpdate, createHeritageRepository, createSessionManager, ApiError, WEEKLY_DEMO_VIEWS
} from '../../shared/heritage-core.js';

const seed = JSON.parse(readFileSync(new URL('../src/data/heritage-sites.json', import.meta.url), 'utf8'));

test('forecastVisits projects a linear trend and never goes negative', () => {
  assert.deepEqual(forecastVisits([10, 20, 30], 2), [40, 50]);
  assert.deepEqual(forecastVisits([30, 20, 10], 5), [0, 0, 0, 0, 0]);
  assert.deepEqual(forecastVisits([], 3), []);
});

test('buildAnalytics totals the seed and labels the data as synthetic', () => {
  const a = buildAnalytics(seed);
  assert.equal(a.sitesCount, 3);
  assert.equal(a.totalVisits, seed.reduce((n, s) => n + s.visits, 0));
  assert.deepEqual(a.weeklyViews, [...WEEKLY_DEMO_VIEWS]);
  assert.equal(a.forecastNext4Weeks.length, 4);
  assert.match(a.dataNotice, /synthetic/);
});

test('applyLocalUpdate validates before changing anything', () => {
  assert.throws(() => applyLocalUpdate(seed, 'hundred-islands', { category: 'casino' }), (e) => e instanceof ApiError && e.status === 422);
  const next = applyLocalUpdate(seed, 'hundred-islands', { tags: [' Islands ', 'Kayaking'] });
  assert.deepEqual(next.find((s) => s.slug === 'hundred-islands').tags, ['Islands', 'Kayaking']);
  assert.notEqual(next, seed);
});

test('repository falls back to the bundled seed only when the API is unreachable', async () => {
  const down = { listSites: () => Promise.reject(new ApiError(0, 'offline')) };
  const res = await createHeritageRepository({ client: down, seed, offlineFallback: true }).listSites();
  assert.equal(res.offline, true);
  assert.equal(res.data.length, 3);
  const strict = createHeritageRepository({ client: down, seed });
  await assert.rejects(strict.listSites(), (e) => e.status === 0);
});

test('session manager rotates tokens once and clears them when refresh fails', async () => {
  const kv = new Map([['refresh', 'old']]);
  const storage = { get: (k) => kv.get(k) ?? null, set: (k, v) => kv.set(k, v) };
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    return calls === 1
      ? new Response(JSON.stringify({ accessToken: 'a2', refreshToken: 'r2' }), { status: 200 })
      : new Response(JSON.stringify({ error: 'Invalid refresh token.' }), { status: 401 });
  };
  const s = createSessionManager({ baseUrl: 'http://api.test', storage, fetchImpl });
  assert.equal(await s.refresh(), 'a2');
  assert.equal(kv.get('refresh'), 'r2');
  assert.equal(await s.refresh(), null);
  assert.equal(s.isAuthenticated(), false);
});
