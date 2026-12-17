<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Heritage sites — PanHeritage Connect' })
import { formatDate, CATEGORIES } from '#shared/heritage-core.js'

const { fetchSites, search, error } = useHeritageSites()
await useAsyncData('sites', () => fetchSites())
const query = ref('')
const category = ref('')
const rows = computed(() => search(query.value, category.value))
</script>
<template>
  <div>
    <div class="page-head">
      <div><p class="type-eyebrow">Content</p><h1 class="type-h1">Heritage sites</h1></div>
    </div>
    <p v-if="error" class="alert alert--error" role="alert">{{ error }}</p>

    <div class="search-container" style="margin-bottom: var(--space-6)">
      <form class="search-form" role="search" aria-label="Filter heritage sites" @submit.prevent>
        <div class="search-form__field search-form__field--grow">
          <label class="search-form__label" for="q">Search heritage sites</label>
          <div class="search-form__control"><AtomsAppIcon name="search" /><input id="q" v-model="query" class="input" type="search" placeholder="Try Bolinao" autocomplete="off"></div>
        </div>
        <div class="search-form__field search-form__field--filter">
          <label class="search-form__label" for="category">Category</label>
          <select id="category" v-model="category" class="select">
            <option value="">All categories</option>
            <option v-for="c in CATEGORIES" :key="c" :value="c">{{ c[0].toUpperCase() + c.slice(1) }}</option>
          </select>
        </div>
      </form>
    </div>
    <p class="u-visually-hidden" role="status" aria-live="polite">{{ rows.length }} site{{ rows.length === 1 ? '' : 's' }} shown.</p>

    <div class="table-container">
      <table class="admin-table">
        <caption>{{ rows.length }} of the province's showcase sites. Visits are synthetic demo figures.</caption>
        <thead><tr><th scope="col">Site</th><th scope="col">Location</th><th scope="col">Category</th><th scope="col">Visits (demo)</th><th scope="col">Updated</th><th scope="col">Actions</th></tr></thead>
        <tbody>
          <tr v-for="s in rows" :key="s.slug">
            <th scope="row" data-label="Site">{{ s.name }}</th>
            <td data-label="Location">{{ s.location }}</td>
            <td data-label="Category"><span class="tag">{{ s.category }}</span></td>
            <td data-label="Visits (demo)">{{ s.visits.toLocaleString('en-PH') }}</td>
            <td data-label="Updated">{{ formatDate(s.updatedAt) }}</td>
            <td data-label="Actions">
              <div class="admin-table__actions">
                <AtomsAppButton :to="`/sites/${s.slug}`" size="sm"><AtomsAppIcon name="edit" />Edit<span class="u-visually-hidden"> {{ s.name }}</span></AtomsAppButton>
                <AtomsAppButton :to="`/sites/${s.slug}?view=1`" variant="ghost" size="sm"><AtomsAppIcon name="eye" />View<span class="u-visually-hidden"> {{ s.name }}</span></AtomsAppButton>
              </div>
            </td>
          </tr>
          <tr v-if="!rows.length"><td colspan="6">No sites match this search.</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
