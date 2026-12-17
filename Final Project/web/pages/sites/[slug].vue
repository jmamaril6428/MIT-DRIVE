<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
import { CATEGORIES, formatDate } from '#shared/heritage-core.js'
import type { HeritageSite } from '~/composables/useHeritageSites'

const route = useRoute()
const slug = String(route.params.slug)
const { fetchSite, updateSite, imageSrc, error } = useHeritageSites()
const { isDemo } = useAuth()
const { data: site } = await useAsyncData(`site-${slug}`, () => fetchSite(slug))
if (!site.value) throw createError({ statusCode: 404, statusMessage: 'Heritage site not found', fatal: true })
useHead({ title: `${site.value.name} — PanHeritage Connect` })

const viewOnly = computed(() => route.query.view === '1')
const form = reactive({
  name: site.value.name, location: site.value.location, category: site.value.category,
  tags: site.value.tags.join(', '), summary: site.value.summary, description: site.value.description,
  visitorTip: site.value.visitorTip, imageAlt: site.value.imageAlt
})
const saved = ref<string | null>(null)
const saving = ref(false)

async function save() {
  saved.value = null
  saving.value = true
  const patch: Partial<HeritageSite> = { ...form, tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean) }
  try {
    site.value = await updateSite(slug, patch)
    saved.value = isDemo.value ? 'Saved in this browser tab (demo mode).' : 'Saved to the PanHeritage API.'
  } catch { /* error shown from composable */ } finally { saving.value = false }
}
</script>
<template>
  <div v-if="site">
    <div class="page-head">
      <div>
        <p class="type-eyebrow"><NuxtLink to="/sites">Heritage sites</NuxtLink> / {{ site.location }}</p>
        <h1 class="type-h1">{{ site.name }}</h1>
        <p class="type-caption">Last updated {{ formatDate(site.updatedAt) }} · slug <code>{{ site.slug }}</code></p>
      </div>
      <AtomsAppButton v-if="viewOnly" :to="`/sites/${site.slug}`">Edit this site</AtomsAppButton>
    </div>

    <div class="detail-container">
      <div class="detail">
        <div>
          <figure class="media">
            <div class="media__frame"><img class="media__img" :src="imageSrc(site)" :alt="site.imageAlt" width="640" height="427"></div>
            <figcaption v-if="site.imageCredit" class="credit">Photo: <a :href="site.imageCredit.url" rel="noopener" target="_blank">{{ site.imageCredit.source }}</a>. {{ site.imageCredit.note }}</figcaption>
          </figure>
          <div v-if="viewOnly" class="type-prose" style="margin-top: var(--space-5)">
            <p class="type-body-lg">{{ site.summary }}</p>
            <p>{{ site.description }}</p>
            <p><strong>Visitor tip:</strong> {{ site.visitorTip }}</p>
            <div class="heritage-card__tags"><span v-for="t in site.tags" :key="t" class="tag">{{ t }}</span></div>
          </div>
        </div>

        <form v-if="!viewOnly" class="form-card" novalidate @submit.prevent="save">
          <h2 class="type-h3" style="margin-bottom: var(--space-4)">Edit content</h2>
          <p v-if="error" class="alert alert--error" role="alert">{{ error }}</p>
          <p v-if="saved" class="alert alert--success" role="status">{{ saved }}</p>
          <div class="form-grid-container"><div class="form-grid">
            <div class="form-field"><label for="f-name">Name</label><input id="f-name" v-model="form.name" class="input" required maxlength="120"></div>
            <div class="form-field"><label for="f-location">Location</label><input id="f-location" v-model="form.location" class="input" required maxlength="120"></div>
            <div class="form-field">
              <label for="f-category">Category</label>
              <select id="f-category" v-model="form.category" class="select"><option v-for="c in CATEGORIES" :key="c" :value="c">{{ c }}</option></select>
            </div>
            <div class="form-field"><label for="f-tags">Tags</label><input id="f-tags" v-model="form.tags" class="input" aria-describedby="f-tags-hint"><span id="f-tags-hint" class="hint">Comma-separated, up to 8.</span></div>
            <div class="form-field form-field--wide"><label for="f-summary">Summary</label><input id="f-summary" v-model="form.summary" class="input" maxlength="300" required></div>
            <div class="form-field form-field--wide"><label for="f-description">Description</label><textarea id="f-description" v-model="form.description" class="input" maxlength="4000" required /></div>
            <div class="form-field form-field--wide"><label for="f-tip">Visitor tip</label><textarea id="f-tip" v-model="form.visitorTip" class="input" rows="3" /></div>
            <div class="form-field form-field--wide"><label for="f-alt">Image alternative text</label><input id="f-alt" v-model="form.imageAlt" class="input" aria-describedby="f-alt-hint"><span id="f-alt-hint" class="hint">Describe the photo for screen-reader users (WCAG 1.1.1).</span></div>
          </div></div>
          <div class="form-actions">
            <AtomsAppButton type="submit" :disabled="saving">{{ saving ? 'Saving…' : 'Save changes' }}</AtomsAppButton>
            <AtomsAppButton to="/sites" variant="secondary">Back to list</AtomsAppButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
