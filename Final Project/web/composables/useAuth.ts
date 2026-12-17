import { createSessionManager } from '#shared/heritage-core.js'

/**
 * Web session = shared session state machine + cookie storage.
 * Tokens live in cookies so the SSR server can forward them to the API;
 * SameSite=Strict blocks cross-site use. (An httpOnly cookie would require a
 * Nuxt server proxy — recorded in ADR-004 as the next hardening step.)
 */
export function useAuth() {
  const config = useRuntimeConfig()
  const opts = { sameSite: 'strict' as const, secure: !import.meta.dev, path: '/' }
  const cookies = {
    access: useCookie<string | null>('ph_access', { ...opts, maxAge: 60 * 60 }),
    refresh: useCookie<string | null>('ph_refresh', { ...opts, maxAge: 60 * 60 * 24 * 7 }),
    demo: useCookie<string | null>('ph_demo', { ...opts, maxAge: 60 * 60 * 8 })
  }
  type Key = keyof typeof cookies
  const session = createSessionManager({
    baseUrl: config.public.apiBase,
    storage: { get: (k: Key) => cookies[k].value ?? null, set: (k: Key, v: string | null) => { cookies[k].value = v } }
  })
  const user = useState<string | null>('auth-user', () => (session.isDemo() ? 'demo' : session.accessToken() ? 'admin' : null))

  const accessToken = computed(() => cookies.access.value ?? null)
  const isAuthenticated = computed(() => Boolean(cookies.access.value || cookies.refresh.value || cookies.demo.value))
  const isDemo = computed(() => config.public.demoMode || cookies.demo.value === '1')

  async function login(username: string, password: string) { user.value = (await session.login(username, password)).username }
  function startDemo() { session.startDemo(); user.value = 'demo' }
  function logout() { session.logout(); user.value = null }
  const refresh = () => session.refresh()

  return { accessToken, user, isAuthenticated, isDemo, login, startDemo, refresh, logout }
}
