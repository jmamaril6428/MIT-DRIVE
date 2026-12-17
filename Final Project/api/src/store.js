import { readFileSync } from 'node:fs';

/**
 * In-memory data store seeded from data/heritage-sites.json.
 * Writes last for the life of the process (documented in ADR-003): enough for
 * a demo, and the interface (all/get/create/update/remove) is what a future
 * database adapter would implement.
 */
const seedUrl = new URL('./data/heritage-sites.json', import.meta.url);
let sites = [];

export const store = {
  reset() { sites = JSON.parse(readFileSync(seedUrl, 'utf8')); },
  all() { return sites.map((s) => ({ ...s })); },
  get(slug) { const s = sites.find((x) => x.slug === slug); return s ? { ...s } : null; },
  create(site) { const s = { ...site, updatedAt: new Date().toISOString() }; sites.push(s); return { ...s }; },
  update(slug, patch) {
    const i = sites.findIndex((x) => x.slug === slug);
    sites[i] = { ...sites[i], ...patch, slug, updatedAt: new Date().toISOString() };
    return { ...sites[i] };
  },
  remove(slug) { const before = sites.length; sites = sites.filter((x) => x.slug !== slug); return sites.length < before; }
};

store.reset();
