<script setup lang="ts">
import { guide, sites } from "./data/heritage";
const base = useRuntimeConfig().app.baseURL;
const photos = base + "photos/";
useHead({ link: [{ rel: "icon", type: "image/svg+xml", href: base + "sun.svg" }] });
useSeoMeta({ title: guide.title, description: guide.introduction });
</script>
<template>
  <a href="#main" class="skip">Skip to content</a>
  <header id="home">
    <nav class="wrap" aria-label="Main">
      <a class="brand" href="#home">
        <svg
          viewBox="0 0 48 42"
          width="43"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path
            d="M24 3v5M9 10l4 4m26-4-4 4M3 23h5m32 0h5M13 25a11 11 0 0122 0M3 29q5-4 10 0t11 0 11 0 10 0M8 36q4-3 9 0t10 0 11 0"
          /></svg
        >Pangasinan
      </a>
      <a href="#places">Destinations</a><a href="#heritage">Heritage</a>
    </nav>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="title">
      <picture>
        <source media="(max-width: 760px)" :srcset="photos + 'small.webp'" />
        <img
          :src="photos + 'sea.webp'"
          :alt="guide.heroAlt"
          width="1760"
          height="990"
          fetchpriority="high"
        />
      </picture>
      <div class="wrap">
        <div class="label">Ilocos Region · Philippines</div>
        <h1 id="title">Discover <em>Pangasinan</em></h1>
        <p>{{ guide.introduction }}</p>
        <a class="button" href="#places"
          >Explore destinations <span aria-hidden="true">↓</span></a
        >
        <a class="caption" href="#place-0"
          ><svg
            width="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M12 22S4 14 4 10a8 8 0 1116 0c0 4-8 12-8 12Z" />
            <circle cx="12" cy="10" r="3" /></svg
          >Hundred Islands, Alaminos</a
        >
      </div>
    </section>
    <section class="wrap section" id="places">
      <div class="label">The destination guide</div>
      <h2>Heritage highlights</h2>
      <div class="grid">
        <article v-for="(site, i) in sites" :id="`place-${i}`" :key="site.name">
          <img
            :srcset="`${photos}${site.image}-640.webp 640w, ${photos}${site.image}.webp 800w`"
            sizes="(min-width: 1380px) 379px, (min-width: 850px) calc(29vw - 1.33rem), 87vw"
            :src="`${photos}${site.image}.webp`"
            width="800"
            height="534"
            loading="lazy"
            :alt="site.alt"
          />
          <div class="label">0{{ i + 1 }} &nbsp; / &nbsp; {{ site.town }}</div>
          <h3>{{ site.name }}</h3>
          <p>{{ site.story }}</p>
          <details>
            <summary>
              Visitor tips<span class="sr"> for {{ site.name }}</span>
            </summary>
            <p>{{ site.tip }}</p>
            <a :href="`https://seepangasinan.com/places/${site.source}/`"
              >{{ site.town }} tourism guide ↗</a
            >
          </details>
        </article>
      </div>
    </section>
    <section id="heritage">
      <div class="wrap section">
        <div class="label">Our heritage</div>
        <h2>A province shaped by water</h2>
        <p>{{ guide.overview }}</p>
      </div>
    </section>
  </main>
  <footer class="wrap">
    Photography: <a href="https://seepangasinan.com/">See Pangasinan</a
    ><a href="#home">Back to top ↑</a>
  </footer>
</template>
<style src="./style.css"></style>
