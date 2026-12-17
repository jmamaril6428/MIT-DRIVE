// Route guard: every dashboard page requires a session; /login is the only public page.
const PUBLIC_PAGES = ['/login']

export default defineNuxtRouteMiddleware((to) => {
  if (PUBLIC_PAGES.includes(to.path)) return
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated.value) return navigateTo({ path: '/login', query: to.fullPath !== '/' ? { next: to.fullPath } : {} })
})
