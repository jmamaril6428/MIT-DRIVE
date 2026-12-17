<script setup lang="ts">
const { isDemo, user } = useAuth()
const route = useRoute()
</script>
<template>
  <div class="app-shell">
    <OrganismsHeaderNavigation v-if="route.path !== '/login'" />
    <p v-if="isDemo && user" class="demo-banner" role="note">
      GitHub Pages demo — data is bundled with the page and edits stay in this browser tab. Run the API locally for full create/update/delete.
    </p>
    <main id="main-content" class="layout-shell app-main" tabindex="-1"><slot /></main>
    <footer class="app-footer layout-shell">
      <p class="type-caption">PanHeritage Connect · MITS02a Final Project · Julius Cesar O. Mamaril (MIT-25-1-SAS-0137) · Pangasinan State University, School of Advanced Studies</p>
    </footer>
  </div>
</template>
