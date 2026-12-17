// PanHeritage Connect — Nuxt 3 admin dashboard.
// Continues Activity 1's nuxt.config.ts.example and Activity 2's Nuxt 3 SSG build.
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'

const demoSlugs: string[] = JSON.parse(
  readFileSync(new URL('../api/src/data/heritage-sites.json', import.meta.url), 'utf8')
).map((s: { slug: string }) => s.slug)

// Demo build (GitHub Pages): no live API is reachable, so the dashboard is
// generated as a client-side app that reads bundled seed data in read-only mode.
// Normal build: SSR dashboard that talks to the live Centralized API.
const demoMode = process.env.NUXT_PUBLIC_DEMO_MODE === 'true'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: !demoMode,
  devtools: { enabled: false },
  alias: {
    '#shared': fileURLToPath(new URL('../shared', import.meta.url)),
    '#seed': fileURLToPath(new URL('../api/src/data', import.meta.url))
  },
  css: [
    '~/assets/css/tokens.css', // Activity 1 — verbatim
    '~/assets/css/base.css', // Activity 1 — verbatim
    '~/assets/css/components.css', // Activity 1 — verbatim
    '~/assets/css/dashboard.css' // Final Project additions, built only from Activity 1 tokens
  ],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:4000',
      demoMode
    }
  },
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    // GitHub Pages runs Jekyll on this repository; Jekyll drops folders that start
    // with "_", so the default "_nuxt/" assets folder is renamed.
    buildAssetsDir: 'assets/',
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'PanHeritage Connect — Admin Dashboard',
      meta: [
        { name: 'description', content: 'Admin dashboard for the Pangasinan Heritage Digital Showcase: manage Hundred Islands, Cape Bolinao Lighthouse and Balungao Hot Springs content.' },
        { name: 'theme-color', content: '#0E566A' },
        { name: 'author', content: 'Julius Cesar O. Mamaril' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: (process.env.NUXT_APP_BASE_URL || '/') + 'favicon.svg' }]
    }
  },
  experimental: { payloadExtraction: false },
  // Pages has no SPA fallback inside a sub-folder, so every demo route gets its own HTML shell.
  nitro: demoMode
    ? { prerender: { routes: ['/', '/login', '/sites', ...demoSlugs.map((slug) => `/sites/${slug}`)] } }
    : {},
  typescript: { strict: true }
})
