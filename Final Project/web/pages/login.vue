<script setup lang="ts">
// Admin login — Activity 1 .input/.btn atoms; POSTs to /auth/login through the shared client.
useHead({ title: 'Sign in — PanHeritage Connect' })
const { login, startDemo, isAuthenticated } = useAuth()
const config = useRuntimeConfig()
const route = useRoute()
const username = ref('')
const password = ref('')
const error = ref<string | null>(null)
const busy = ref(false)
const next = computed(() => (typeof route.query.next === 'string' && route.query.next.startsWith('/') ? route.query.next : '/'))

if (isAuthenticated.value) await navigateTo(next.value)

async function submit() {
  error.value = null
  busy.value = true
  try {
    await login(username.value.trim(), password.value)
    await navigateTo(next.value)
  } catch (e: any) {
    error.value = e?.message || 'Sign-in failed.'
  } finally { busy.value = false }
}
async function demo() { startDemo(); await navigateTo(next.value) }
</script>
<template>
  <section class="login form-card" aria-labelledby="login-title">
    <span class="site-header__mark" aria-hidden="true">P</span>
    <p class="type-eyebrow">PanHeritage Connect</p>
    <h1 id="login-title" class="type-h2">Admin sign in</h1>
    <p class="type-small" style="margin-block: var(--space-2) var(--space-5)">Manage content for Hundred Islands, Cape Bolinao Lighthouse and Balungao Hot Springs.</p>

    <template v-if="!config.public.demoMode">
      <p v-if="error" class="alert alert--error" role="alert">{{ error }}</p>
      <form class="form-grid" novalidate @submit.prevent="submit">
        <div class="form-field">
          <label for="username">Username</label>
          <input id="username" v-model="username" class="input" name="username" autocomplete="username" required>
        </div>
        <div class="form-field">
          <label for="password">Password</label>
          <input id="password" v-model="password" class="input" name="password" type="password" autocomplete="current-password" required>
        </div>
        <AtomsAppButton type="submit" :disabled="busy || !username || !password">{{ busy ? 'Signing in…' : 'Sign in' }}</AtomsAppButton>
      </form>
      <p class="type-caption" style="margin-top: var(--space-4)">Demo account for assessment: see the Final Project README.</p>
    </template>

    <template v-else>
      <p class="alert alert--success">This copy runs on GitHub Pages without the API, so sign-in is replaced by a read-only demo session using the bundled seed data.</p>
      <AtomsAppButton class="btn--block" @click="demo">Open read-only demo</AtomsAppButton>
    </template>
  </section>
</template>
