/**
 * PanHeritage Connect — shared business logic (platform-neutral ES module).
 *
 * Imported unchanged by:
 *   - api/      (Node.js/Express)  → validation, slug rules, analytics maths
 *   - web/      (Nuxt 3 composable useHeritageSites.ts)
 *   - mobile/   (React Native services/api.ts)
 *
 * Rules for this file: no DOM, no React, no Vue, no Node built-ins. Only
 * standard JavaScript plus an injected `fetch`, so every client can run it.
 */

/** Categories used since Activity 1's Search Form molecule. */
export const CATEGORIES = Object.freeze(['nature', 'landmark', 'wellness', 'culture']);

/** Fields a client may send when creating or updating a site. */
export const EDITABLE_FIELDS = Object.freeze([
  'name', 'location', 'category', 'tags', 'summary', 'description', 'visitorTip', 'image', 'imageAlt', 'imageCredit'
]);

/**
 * @typedef {Object} ImageCredit
 * @property {string} source   Publisher of the photograph
 * @property {string} url      Page the photograph was taken from
 * @property {string} note     Rights status
 *
 * @typedef {Object} HeritageSite
 * @property {string} slug
 * @property {string} name
 * @property {string} location
 * @property {string} category
 * @property {string[]} tags
 * @property {string} summary
 * @property {string} description
 * @property {string} visitorTip
 * @property {string} image      File name inside /photos
 * @property {string} imageAlt
 * @property {ImageCredit} imageCredit
 * @property {number} visits     Demo page-view counter (synthetic, not tourism data)
 * @property {string} updatedAt  ISO timestamp
 */

/** Turn a display name into a URL slug: "Cape Bolinao Lighthouse" → "cape-bolinao-lighthouse". */
export function slugify(text) {
  return String(text ?? '')
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

const isNonEmpty = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;

/**
 * Validate a create/update payload. Returns a list of human-readable errors
 * (empty list = valid). `partial` allows updates that send only some fields.
 * @returns {string[]}
 */
export function validateSite(input, { partial = false } = {}) {
  const errors = [];
  if (!input || typeof input !== 'object' || Array.isArray(input)) return ['Body must be a JSON object.'];
  const unknown = Object.keys(input).filter((k) => !EDITABLE_FIELDS.includes(k));
  if (unknown.length) errors.push(`Unknown field(s): ${unknown.join(', ')}.`);

  const need = (key) => !partial || key in input;
  if (need('name') && !isNonEmpty(input.name, 120)) errors.push('name is required (1–120 characters).');
  if (need('location') && !isNonEmpty(input.location, 120)) errors.push('location is required (1–120 characters).');
  if (need('category') && !CATEGORIES.includes(input.category)) errors.push(`category must be one of: ${CATEGORIES.join(', ')}.`);
  if (need('summary') && !isNonEmpty(input.summary, 300)) errors.push('summary is required (1–300 characters).');
  if (need('description') && !isNonEmpty(input.description, 4000)) errors.push('description is required (1–4000 characters).');
  if ('tags' in input && (!Array.isArray(input.tags) || input.tags.length > 8 || !input.tags.every((t) => isNonEmpty(t, 30)))) {
    errors.push('tags must be an array of up to 8 short strings.');
  }
  for (const key of ['visitorTip', 'image', 'imageAlt']) {
    if (key in input && typeof input[key] !== 'string') errors.push(`${key} must be a string.`);
  }
  if ('image' in input && input.image && !/^[a-z0-9-]+\.(webp|jpg|png|svg)$/.test(input.image)) {
    errors.push('image must be a plain file name such as hundred-islands.webp.');
  }
  return errors;
}

/** Keep only editable fields and trim strings (used before persisting). */
export function sanitizeSite(input) {
  const out = {};
  for (const key of EDITABLE_FIELDS) {
    if (!(key in input)) continue;
    const v = input[key];
    out[key] = typeof v === 'string' ? v.trim() : Array.isArray(v) ? v.map((t) => String(t).trim()) : v;
  }
  return out;
}

/** Case-insensitive search over name, location, tags and summary, with optional category filter. */
export function filterSites(sites, { query = '', category = '' } = {}) {
  const q = String(query).trim().toLowerCase();
  return sites.filter((s) => {
    if (category && s.category !== category) return false;
    if (!q) return true;
    const haystack = [s.name, s.location, s.summary, ...(s.tags || [])].join(' ').toLowerCase();
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });
}

/** Stable alphabetical sort used by both clients' list views. */
export function sortSites(sites, key = 'name') {
  return [...sites].sort((a, b) => String(a[key]).localeCompare(String(b[key])));
}

/** Dashboard/analytics maths, used by the API's /analytics/summary and by offline clients. */
export function summarize(sites) {
  const totalVisits = sites.reduce((n, s) => n + (Number(s.visits) || 0), 0);
  const lastUpdated = sites.reduce((latest, s) => (s.updatedAt > latest ? s.updatedAt : latest), '');
  const byCategory = {};
  for (const s of sites) byCategory[s.category] = (byCategory[s.category] || 0) + 1;
  const top = sortSites(sites, 'name').sort((a, b) => (b.visits || 0) - (a.visits || 0))[0];
  return { totalVisits, sitesCount: sites.length, lastUpdated: lastUpdated || null, byCategory, mostVisited: top ? top.slug : null };
}

/**
 * Simple explainable "predictive" feature (Final Project requirement C):
 * a least-squares linear trend over a weekly visit series, projected forward.
 * Returns whole numbers, never negative.
 */
export function forecastVisits(series, weeksAhead = 4) {
  const n = series.length;
  if (n === 0) return [];
  if (n === 1) return Array(weeksAhead).fill(Math.max(0, Math.round(series[0])));
  const xMean = (n - 1) / 2;
  const yMean = series.reduce((a, b) => a + b, 0) / n;
  let num = 0; let den = 0;
  series.forEach((y, x) => { num += (x - xMean) * (y - yMean); den += (x - xMean) ** 2; });
  const slope = num / den;
  const intercept = yMean - slope * xMean;
  return Array.from({ length: weeksAhead }, (_, i) => Math.max(0, Math.round(intercept + slope * (n + i))));
}

/** Format an ISO date for display (en-PH, Asia/Manila), identical on web and mobile. */
export function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'Asia/Manila' });
}

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

/**
 * The single API client used by BOTH the Nuxt dashboard and the Expo app.
 *
 * @param {Object} opts
 * @param {string} opts.baseUrl                  e.g. http://localhost:4000
 * @param {() => (string|null)} [opts.getToken]  returns current access token
 * @param {() => Promise<string|null>} [opts.onUnauthorized] refresh hook; returns new token or null
 * @param {typeof fetch} [opts.fetchImpl]
 */
export function createHeritageClient({ baseUrl, getToken = () => null, onUnauthorized, fetchImpl } = {}) {
  const doFetch = fetchImpl || globalThis.fetch.bind(globalThis);
  const root = String(baseUrl || '').replace(/\/+$/, '');

  async function request(method, path, body, retried = false) {
    const headers = { Accept: 'application/json' };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    let res;
    try {
      res = await doFetch(`${root}${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    } catch (err) {
      throw new ApiError(0, 'Cannot reach the PanHeritage API. Check your connection.', String(err));
    }
    if (res.status === 401 && !retried && onUnauthorized && !path.startsWith('/auth/')) {
      const fresh = await onUnauthorized();
      if (fresh) return request(method, path, body, true);
    }
    if (res.status === 204) return null;
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const msg = (data && data.error) || (res.status === 429 ? 'Too many requests — please wait and try again.' : `Request failed (${res.status}).`);
      throw new ApiError(res.status, msg, data && data.details);
    }
    return data;
  }

  return {
    login: (username, password) => request('POST', '/auth/login', { username, password }),
    refresh: (refreshToken) => request('POST', '/auth/refresh', { refreshToken }),
    listSites: () => request('GET', '/sites').then((d) => d.sites),
    getSite: (slug) => request('GET', `/sites/${encodeURIComponent(slug)}`).then((d) => d.site),
    createSite: (site) => request('POST', '/sites', site).then((d) => d.site),
    updateSite: (slug, patch) => request('PUT', `/sites/${encodeURIComponent(slug)}`, patch).then((d) => d.site),
    deleteSite: (slug) => request('DELETE', `/sites/${encodeURIComponent(slug)}`),
    analytics: () => request('GET', '/analytics/summary')
  };
}

/** Resolve an image file name to a full URL on the API's /photos route. */
export function photoUrl(baseUrl, image) {
  return image ? `${String(baseUrl).replace(/\/+$/, '')}/photos/${image}` : '';
}

/**
 * Synthetic weekly page-view series for the demo dashboard. These are NOT
 * tourism arrival statistics; they stand in for the analytics feed a real
 * deployment would read. Kept deterministic so tests and screenshots repeat.
 */
export const WEEKLY_DEMO_VIEWS = Object.freeze([402, 431, 455, 470, 498, 512, 540, 566]);
export const DEMO_DATA_NOTICE = 'Demo analytics: synthetic page-view counts, not official tourism arrivals.';

/** Analytics payload built identically by the API and by the offline/demo clients. */
export function buildAnalytics(sites, weekly = WEEKLY_DEMO_VIEWS, weeksAhead = 4) {
  return {
    ...summarize(sites),
    weeklyViews: [...weekly],
    forecastNext4Weeks: forecastVisits(weekly, weeksAhead),
    dataNotice: DEMO_DATA_NOTICE
  };
}

/** Apply a validated partial update to a local list (demo/offline mode). Throws ApiError(422) on invalid input. */
export function applyLocalUpdate(sites, slug, patch, now = new Date()) {
  const errors = validateSite(patch, { partial: true });
  if (errors.length) throw new ApiError(422, errors.join(' '), errors);
  const clean = sanitizeSite(patch);
  return sites.map((s) => (s.slug === slug ? { ...s, ...clean, updatedAt: now.toISOString() } : s));
}

/**
 * Data repository used by both clients: live API first, with the bundled seed
 * as the source in demo mode (web on GitHub Pages) or as an offline fallback
 * (mobile on weak signal). Every result says whether it came from the API.
 *
 * @param {Object} opts
 * @param {ReturnType<typeof createHeritageClient>} opts.client
 * @param {Array} [opts.seed]                 bundled copy of heritage-sites.json
 * @param {() => boolean} [opts.isDemo]       true → never call the API
 * @param {boolean} [opts.offlineFallback]    true → use the seed when the API is unreachable
 * @param {{ get(): Array|null, set(v: Array): void }} [opts.local] where demo edits persist (default: in memory)
 */
export function createHeritageRepository({ client, seed = [], isDemo = () => false, offlineFallback = false, local }) {
  let memory = null;
  const store = local || { get: () => memory, set: (v) => { memory = v; } };
  const localSites = () => {
    if (!store.get()) store.set(sortSites(seed.map((s) => ({ ...s, tags: [...(s.tags || [])] }))));
    return store.get();
  };
  const isNetworkError = (e) => e instanceof ApiError && e.status === 0;

  async function withFallback(live, offline) {
    if (isDemo()) return { data: offline(), offline: true };
    try {
      return { data: await live(), offline: false };
    } catch (e) {
      if (offlineFallback && isNetworkError(e)) return { data: offline(), offline: true };
      throw e;
    }
  }

  return {
    listSites: () => withFallback(async () => sortSites(await client.listSites()), localSites),
    getSite: (slug) => withFallback(
      () => client.getSite(slug).catch((e) => { if (e instanceof ApiError && e.status === 404) return null; throw e; }),
      () => localSites().find((s) => s.slug === slug) ?? null
    ),
    async updateSite(slug, patch) {
      if (!isDemo()) return client.updateSite(slug, patch);
      store.set(applyLocalUpdate(localSites(), slug, patch));
      return localSites().find((s) => s.slug === slug) ?? null;
    },
    analytics: async () => (isDemo() ? buildAnalytics(localSites()) : client.analytics()),
    search: (sites, query = '', category = '') => filterSites(sites, { query, category })
  };
}

/** User-facing message for any error thrown by the shared client. */
export function errorMessage(err) {
  return err instanceof ApiError ? err.message : 'Unexpected error.';
}

/**
 * Platform-neutral session state machine (login, single refresh with token
 * rotation, logout). Each platform supplies only a key/value `storage`
 * (cookies on web; SecureStore/AsyncStorage could back it on mobile).
 *
 * @param {{ get(k:string):(string|null), set(k:string, v:(string|null)):void }} storage
 */
export function createSessionManager({ baseUrl, storage, fetchImpl }) {
  const client = createHeritageClient({ baseUrl, fetchImpl });
  const save = (res) => {
    storage.set('access', res.accessToken);
    storage.set('refresh', res.refreshToken);
    return res;
  };
  const logout = () => { storage.set('access', null); storage.set('refresh', null); storage.set('demo', null); };
  return {
    accessToken: () => storage.get('access'),
    isDemo: () => storage.get('demo') === '1',
    isAuthenticated: () => Boolean(storage.get('access') || storage.get('refresh') || storage.get('demo')),
    async login(username, password) { return save(await client.login(username, password)).user; },
    startDemo() { storage.set('demo', '1'); },
    async refresh() {
      const token = storage.get('refresh');
      if (!token) return null;
      try { return save(await client.refresh(token)).accessToken; } catch { logout(); return null; }
    },
    logout
  };
}
