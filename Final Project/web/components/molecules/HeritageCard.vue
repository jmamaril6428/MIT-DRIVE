<script setup lang="ts">
// MOLECULE — Heritage Card (Activity 1 `.heritage-card`, container `card`): same markup contract, now fed by the API.
import type { HeritageSite } from '~/composables/useHeritageSites'
defineProps<{ site: HeritageSite; imageSrc: string; priority?: boolean }>()
</script>
<template>
  <div class="card-container">
    <article class="heritage-card">
      <figure class="media heritage-card__media">
        <div class="media__frame">
          <img class="media__img" :src="imageSrc" :alt="site.imageAlt" width="640" height="427" :loading="priority ? 'eager' : 'lazy'" decoding="async">
        </div>
      </figure>
      <div class="heritage-card__body">
        <p class="heritage-card__place"><AtomsAppIcon name="pin" size="sm" />{{ site.location }}</p>
        <h3 class="heritage-card__title"><NuxtLink :to="`/sites/${site.slug}`">{{ site.name }}</NuxtLink></h3>
        <p class="heritage-card__desc">{{ site.summary }}</p>
        <div class="heritage-card__tags">
          <span v-for="(tag, i) in site.tags" :key="tag" :class="['tag', i === 1 && 'tag--accent']">{{ tag }}</span>
        </div>
        <div class="heritage-card__actions">
          <AtomsAppButton :to="`/sites/${site.slug}`" variant="secondary" size="sm">Edit {{ site.name }}</AtomsAppButton>
        </div>
      </div>
    </article>
  </div>
</template>
