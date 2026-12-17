<script setup lang="ts">
// ATOM — Button (Activity 1 `.btn`): NuxtLink for navigation, <button> for actions, 44px minimum target.
const props = defineProps<{ to?: string; variant?: 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger'; size?: 'sm' | 'lg'; type?: 'button' | 'submit'; disabled?: boolean }>()
const cls = computed(() => ['btn', `btn--${props.variant || 'primary'}`, props.size && `btn--${props.size}`])
</script>
<template>
  <NuxtLink v-if="to" :to="to" :class="cls"><slot /></NuxtLink>
  <button v-else :type="type || 'button'" :class="cls" :disabled="disabled"><slot /></button>
</template>
