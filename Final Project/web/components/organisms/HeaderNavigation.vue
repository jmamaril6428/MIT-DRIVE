<script setup lang="ts">
// ORGANISM — Header Navigation (Activity 1 `.site-header`, container `site-header`):
// skip link, real <nav> landmark, aria-expanded disclosure below 48rem, Escape closes and restores focus.
const route = useRoute()
const { user, isDemo, logout } = useAuth()
const open = ref(false)
const menuBtn = ref<HTMLButtonElement | null>(null)
const links = [
  { to: '/', label: 'Dashboard', icon: 'dashboard' as const },
  { to: '/sites', label: 'Heritage sites', icon: 'list' as const }
]
const isCurrent = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))
watch(() => route.fullPath, () => { open.value = false })
function closeMenu() { open.value = false; menuBtn.value?.focus() }
async function signOut() { logout(); await navigateTo('/login') }
</script>
<template>
  <div class="header-container">
    <header class="site-header">
      <a class="skip-link" href="#main-content">Skip to content</a>
      <div class="site-header__bar layout-shell">
        <NuxtLink to="/" class="site-header__brand">
          <span class="site-header__mark" aria-hidden="true">P</span>
          <span class="site-header__brand-text">
            <span class="site-header__brand-name">PanHeritage Connect</span>
            <span class="site-header__brand-sub">Admin dashboard</span>
          </span>
        </NuxtLink>
        <nav class="site-header__nav" aria-label="Primary">
          <ul class="site-header__nav-list">
            <li v-for="l in links" :key="l.to" class="site-header__nav-item">
              <NuxtLink class="nav-item__link" :to="l.to" :aria-current="isCurrent(l.to) ? 'page' : undefined">
                <AtomsAppIcon :name="l.icon" class="nav-item__icon" /><span class="nav-item__label">{{ l.label }}</span>
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <div class="site-header__actions">
          <span v-if="user" class="tag" :class="isDemo && 'tag--accent'">{{ isDemo ? 'Read-only demo' : `Signed in: ${user}` }}</span>
          <button v-if="user" type="button" class="btn btn--secondary btn--sm site-header__cta" @click="signOut">
            <AtomsAppIcon name="logout" />Sign out
          </button>
          <button ref="menuBtn" type="button" class="site-header__menu-btn" aria-controls="mobile-menu" :aria-expanded="open" :aria-label="open ? 'Close navigation' : 'Open navigation'" @click="open = !open">
            <AtomsAppIcon :name="open ? 'close' : 'menu'" size="md" />
          </button>
        </div>
      </div>
      <nav v-show="open" id="mobile-menu" class="site-header__mobile-nav layout-shell" aria-label="Mobile primary" @keydown.esc="closeMenu">
        <NuxtLink v-for="l in links" :key="l.to" class="nav-item__link" :to="l.to" :aria-current="isCurrent(l.to) ? 'page' : undefined">{{ l.label }}</NuxtLink>
        <button v-if="user" type="button" class="btn btn--secondary btn--sm" @click="signOut">Sign out</button>
      </nav>
    </header>
  </div>
</template>
