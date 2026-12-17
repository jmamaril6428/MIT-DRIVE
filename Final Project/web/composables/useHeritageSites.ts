/**
 * useHeritageSites — the web wrapper around the SHARED business logic.
 *
 * Everything that matters (HTTP calls, token retry, demo/offline repository,
 * validation, filtering, sorting, analytics maths, forecasting) comes from
 * ../shared/heritage-core.js, the same module the Expo app's services/api.ts
 * imports. This file only adds Vue reactivity (useState) on top.
 */
import {
  createHeritageClient, createHeritageRepository, errorMessage, photoUrl, ApiError
} from '#shared/heritage-core.js'
import seed from '#seed/heritage-sites.json'

export interface HeritageSite {
  slug: string; name: string; location: string; category: string; tags: string[]
  summary: string; description: string; visitorTip: string; image: string; imageAlt: string
  imageCredit: { source: string; url: string; note: string } | null
  visits: number; updatedAt: string
}

export function useHeritageSites() {
  const config = useRuntimeConfig()
  const auth = useAuth()
  const sites = useState<HeritageSite[]>('heritage-sites', () => [])
  const demoSites = useState<HeritageSite[] | null>('heritage-demo-sites', () => null)
  const loading = useState('heritage-loading', () => false)
  const error = useState<string | null>('heritage-error', () => null)

  const client = createHeritageClient({
    baseUrl: config.public.apiBase,
    getToken: () => auth.accessToken.value,
    onUnauthorized: auth.refresh
  })
  const repo = createHeritageRepository({
    client, seed, isDemo: () => auth.isDemo.value,
    local: { get: () => demoSites.value, set: (v: HeritageSite[]) => { demoSites.value = v } }
  })

  const run = async <T>(fn: () => Promise<T>): Promise<T> => {
    loading.value = true
    error.value = null
    try { return await fn() } catch (e) {
      error.value = errorMessage(e)
      if (e instanceof ApiError && e.status === 401) { auth.logout(); await navigateTo('/login') }
      throw e
    } finally { loading.value = false }
  }

  async function fetchSites() {
    sites.value = (await run(() => repo.listSites())).data
    return sites.value
  }
  const fetchSite = async (slug: string): Promise<HeritageSite | null> => (await run(() => repo.getSite(slug))).data
  async function updateSite(slug: string, data: Partial<HeritageSite>) {
    const updated: HeritageSite = await run(() => repo.updateSite(slug, data))
    sites.value = sites.value.map((s) => (s.slug === slug ? updated : s))
    return updated
  }
  const fetchAnalytics = () => run(() => repo.analytics())
  const search = (query: string, category: string) => repo.search(sites.value, query, category) as HeritageSite[]
  const imageSrc = (site: HeritageSite) =>
    auth.isDemo.value ? `${config.app.baseURL}photos/${site.image}` : photoUrl(config.public.apiBase, site.image)

  return { sites, loading, error, fetchSites, fetchSite, updateSite, fetchAnalytics, search, imageSrc }
}
