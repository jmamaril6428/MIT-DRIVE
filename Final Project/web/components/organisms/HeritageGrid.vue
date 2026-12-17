<script setup lang="ts">
// ORGANISM — Heritage Grid (Activity 1 `.heritage-grid`, container `heritage-grid`): 1 → 2 → 3 columns by container width.
import type { HeritageSite } from '~/composables/useHeritageSites'
defineProps<{ sites: HeritageSite[]; imageSrc: (s: HeritageSite) => string }>()
</script>
<template>
  <div class="grid-container">
    <div class="heritage-grid">
      <MoleculesHeritageCard v-for="(site, i) in sites" :key="site.slug" :site="site" :image-src="imageSrc(site)" :priority="i === 0" />
    </div>
  </div>
</template>
