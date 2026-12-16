### Activity 2 · The Pangasinan Heritage Digital Showcase

A mobile-first Nuxt 3 static guide to Alaminos’ Hundred Islands, Cape Bolinao Lighthouse and Balungao Hot Spring, with a short history of the province’s relationship with water.

#### What this folder contains

| Item | What it is |
|---|---|
| [2026 Activity 2.pdf](2026%20Activity%202.pdf) | The assignment brief, as issued. Unmodified. |
| [pangasinan-heritage-showcase/](pangasinan-heritage-showcase/) | The Nuxt 3 source — `app.vue`, `style.css`, `nuxt.config.ts`, `verify.mjs`. |
| [generated_site/](generated_site/) | The static build GitHub Pages serves. Generated from the source above; never edited by hand. |
| [Report/](Report/) | The written implementation report (PDF) with its own README. |
| [performance_audit/](performance_audit/) | The 2.3 Lighthouse audit — scores, findings, fixes and the raw reports. |

#### Deliverables

- **2.1 Static generation** — [source](pangasinan-heritage-showcase/) and [generated HTML and assets](generated_site/).
- **2.2 GitHub Pages** — [published here](https://jmamaril6428.github.io/MIT-DRIVE/Activity%202/generated_site/) from the existing `main` branch root, legacy build, no workflow.
- **2.3 Performance audit** — [audit, findings and evidence](performance_audit/), measured with Lighthouse 12.8.2 in mobile navigation mode against the live URL above.

#### Lighthouse result — mobile, live URL

| Category | Target | Measured |
|---|---:|---:|
| Performance | ≥ 80 | 99 |
| Accessibility | ≥ 85 | 100 |
| Best Practices | ≥ 85 | 96 |
| SEO | ≥ 90 | 100 |

All four categories clear their targets. The audit raised two findings, both fixed in the same pass: the page requested `/favicon.ico` from the domain root and received a 404 (it now links to its own `sun.svg`), and the three destination cards served 800-pixel images to every viewport (they now offer 640-pixel WebP variants through `srcset` and `sizes`). A local re-run of the revised build scored 100/100/100/100; that is a local measurement and is not presented as the live score. The raw HTML and JSON reports are in [performance_audit/](performance_audit/).

#### Reproduce from Activity 2 with Node 22.23 and npm

```sh
cd pangasinan-heritage-showcase
npm ci
npm run generate
mkdir -p ../generated_site
cp -R .output/public/. ../generated_site/
npm run verify
```
