### Activity 2 · The Pangasinan Heritage Digital Showcase

A mobile-first Nuxt 3 static guide to Alaminos’ Hundred Islands, Cape Bolinao Lighthouse and Balungao Hot Spring, with a short history of the province’s relationship with water.

- **2.1 Static generation:** [source](pangasinan-heritage-showcase/) and [generated HTML and assets](generated_site/).
- **2.2 GitHub Pages:** [live showcase](https://jmamaril6428.github.io/MIT-DRIVE/Activity%202/generated_site/) under the existing main branch root.
- **2.3 Performance audit:** [mobile Lighthouse results and reports](performance_audit/) · [screenshot](performance_audit/lighthouse-mobile.png).

#### Reproduce from Activity 2 with Node 22.23 and npm

```sh
cd pangasinan-heritage-showcase
npm ci
npm run generate
mkdir -p ../generated_site
cp -R .output/public/. ../generated_site/
npm run verify
```

#### Lighthouse mobile · 16 December 2026

| Category | Target | Live GitHub Pages | Revised local build |
|---|---:|---:|---:|
| Performance | ≥ 80 | 99 | 100 |
| Accessibility | ≥ 85 | 100 | 100 |
| Best Practices | ≥ 85 | 96 | 100 |
| SEO | ≥ 90 | 100 | 100 |

The live audit covers commit `5faa578`. The local retest includes the favicon and responsive image fixes.
