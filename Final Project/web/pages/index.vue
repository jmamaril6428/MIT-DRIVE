<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Dashboard — PanHeritage Connect' })
import { formatDate } from '#shared/heritage-core.js'

const { sites, fetchSites, fetchAnalytics, imageSrc, error } = useHeritageSites()
const { data: analytics } = await useAsyncData('analytics', async () => { await fetchSites(); return fetchAnalytics() })

const bars = computed(() => {
  const a = analytics.value
  if (!a) return []
  const all = [...a.weeklyViews.map((v: number) => ({ v, predicted: false })), ...a.forecastNext4Weeks.map((v: number) => ({ v, predicted: true }))]
  const max = Math.max(...all.map((b) => b.v))
  return all.map((b, i) => ({ ...b, pct: Math.round((b.v / max) * 100), label: b.predicted ? `F${i - a.weeklyViews.length + 1}` : `W${i + 1}` }))
})
</script>
<template>
  <div>
    <div class="page-head">
      <div>
        <p class="type-eyebrow">Pangasinan Provincial Tourism · Content operations</p>
        <h1 class="type-h1">Heritage dashboard</h1>
      </div>
      <AtomsAppButton to="/sites" variant="secondary"><AtomsAppIcon name="list" />Manage sites</AtomsAppButton>
    </div>
    <p v-if="error" class="alert alert--error" role="alert">{{ error }}</p>

    <section v-if="analytics" class="stats-container" aria-label="Key figures">
      <div class="stats">
        <MoleculesStatCard label="Total sites" :value="analytics.sitesCount" icon="list" hint="Published heritage destinations" />
        <MoleculesStatCard label="Total visits (demo)" :value="analytics.totalVisits.toLocaleString('en-PH')" icon="chart" hint="Synthetic page views, not tourism arrivals" />
        <MoleculesStatCard label="Last updated" :value="formatDate(analytics.lastUpdated)" icon="clock" hint="Most recent content edit" />
      </div>
    </section>

    <section v-if="analytics" class="section" aria-labelledby="forecast-title">
      <h2 id="forecast-title" class="type-h3">Page-view trend and 4-week forecast</h2>
      <div class="forecast">
        <p class="type-small">Least-squares linear trend over the last 8 weeks (shared <code>forecastVisits()</code>), projected 4 weeks ahead. Predicted next week: <strong>{{ analytics.forecastNext4Weeks[0] }}</strong> views.</p>
        <ul class="forecast__bars" aria-label="Weekly page views, then forecast">
          <li v-for="b in bars" :key="b.label" :class="['forecast__bar', b.predicted && 'forecast__bar--predicted']">
            <span>{{ b.v }}</span>
            <span class="forecast__fill" :style="{ height: b.pct + '%' }" aria-hidden="true" />
            <span>{{ b.label }}<span class="u-visually-hidden">{{ b.predicted ? ' (forecast)' : '' }}</span></span>
          </li>
        </ul>
        <ul class="legend"><li><span class="legend__swatch" aria-hidden="true" />Observed (W1–W8)</li><li><span class="legend__swatch legend__swatch--predicted" aria-hidden="true" />Forecast (F1–F4)</li></ul>
        <p class="type-caption" style="margin-top: var(--space-2)">{{ analytics.dataNotice }}</p>
      </div>
    </section>

    <section class="section" aria-labelledby="sites-title">
      <h2 id="sites-title" class="type-h3">Heritage sites</h2>
      <OrganismsHeritageGrid :sites="sites" :image-src="imageSrc" />
    </section>
  </div>
</template>
