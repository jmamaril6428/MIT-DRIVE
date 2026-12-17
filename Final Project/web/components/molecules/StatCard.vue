<script setup lang="ts">
// MOLECULE — Stat Card (new in the Final Project, composed from Activity 1 Icon + Typography atoms).
defineProps<{ label: string; value: string | number; icon: 'list' | 'chart' | 'clock'; hint?: string }>()
</script>
<template>
  <article class="stat-card">
    <span class="stat-card__icon"><AtomsAppIcon :name="icon" size="md" /></span>
    <div>
      <p class="type-eyebrow">{{ label }}</p>
      <p class="stat-card__value">{{ value }}</p>
      <p v-if="hint" class="type-caption">{{ hint }}</p>
    </div>
  </article>
</template>
