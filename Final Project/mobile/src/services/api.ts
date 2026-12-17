/**
 * Mobile API service — the React Native wrapper around the SHARED business
 * logic in ../shared/heritage-core.js (the same module used by the Nuxt
 * composable web/composables/useHeritageSites.ts).
 *
 * Shared (not re-implemented here): HTTP client, error model, live-or-offline
 * repository, filtering, sorting, validation, date formatting, photo URLs.
 * Mobile-only: base-URL selection for emulators / Expo Go on a phone.
 */
import { Platform } from 'react-native';
import {
  createHeritageClient, createHeritageRepository, formatDate, photoUrl, ApiError, CATEGORIES
} from '../../../shared/heritage-core.js';
import seed from '../../../api/src/data/heritage-sites.json';

export type HeritageSite = (typeof seed)[number];

// Android emulators reach the host machine at 10.0.2.2; everything else uses localhost.
// Override with EXPO_PUBLIC_API_BASE (e.g. your computer's LAN IP for Expo Go on a phone).
export const API_BASE =
  process.env.EXPO_PUBLIC_API_BASE || (Platform.OS === 'android' ? 'http://10.0.2.2:4000' : 'http://localhost:4000');

// Tourists read public routes only; the bundled seed keeps the app useful on weak signal.
const repo = createHeritageRepository({ client: createHeritageClient({ baseUrl: API_BASE }), seed, offlineFallback: true });

export interface SitesResult { sites: HeritageSite[]; offline: boolean }

export const loadSites = async (): Promise<SitesResult> => {
  const { data, offline } = await repo.listSites();
  return { sites: data, offline };
};
export const loadSite = async (slug: string): Promise<HeritageSite | null> => (await repo.getSite(slug)).data;
export const searchSites = (sites: HeritageSite[], query: string, category = ''): HeritageSite[] =>
  repo.search(sites, query, category);
export const imageUrl = (site: HeritageSite) => photoUrl(API_BASE, site.image);
export { formatDate, CATEGORIES, ApiError };
