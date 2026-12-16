### Activity 2 · The Pangasinan Heritage Digital Showcase

A mobile-first Nuxt 3 static guide to Alaminos’ Hundred Islands, Cape Bolinao Lighthouse and Balungao Hot Spring, with a short history of the province’s relationship with water.

- **2.1 Static generation:** [source](pangasinan-heritage-showcase/) and [generated HTML and assets](generated_site/).
- **2.2 GitHub Pages:** [publication target](https://jmamaril6428.github.io/MIT-DRIVE/Activity%202/generated_site/) under the existing main branch root. Verify after publication; local checks do not establish public availability.
- **2.3 Performance audit:** [screenshot instructions](performance_audit/). Audit pending.

#### Reproduce from Activity 2 with Node 22.23 and npm

```sh
cd pangasinan-heritage-showcase
npm ci
npm run generate
mkdir -p ../generated_site
cp -R .output/public/. ../generated_site/
npm run verify
```

#### Lighthouse targets

| Category | Target | Score |
|---|---:|---|
| Performance | ≥ 80 | Not yet measured |
| Accessibility | ≥ 85 | Not yet measured |
| Best Practices | ≥ 85 | Not yet measured |
| SEO | ≥ 90 | Not yet measured |
