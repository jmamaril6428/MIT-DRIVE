### Deliverable 2.3 — Lighthouse Audit

**Site audited:** [Pangasinan Heritage Digital Showcase](https://jmamaril6428.github.io/MIT-DRIVE/Activity%202/generated_site/)
**Tool:** Chrome Lighthouse 12.8.2, Navigation mode, Mobile, simulated throttling
**Date:** 16 December 2026

| Category | Target | Live GitHub Pages | After Fixes (Local) |
|---|---:|---:|---:|
| Performance | ≥ 80 | 🟢 99 | 🟢 100 |
| Accessibility | ≥ 85 | 🟢 100 | 🟢 100 |
| Best Practices | ≥ 85 | 🟢 96 | 🟢 100 |
| SEO | ≥ 90 | 🟢 100 | 🟢 100 |

✅ All four categories exceed the target scores.

- **Live GitHub Pages:** measured on the published site at commit `5faa578`.
- **After Fixes (Local):** measured on the revised build, served locally at the same `/MIT-DRIVE/Activity%202/generated_site/` path. These scores come from a separate local run. They are not a second measurement of the live site.

#### Evidence

| File | Description |
|---|---|
| [lighthouse-mobile.png](lighthouse-mobile.png) | Screenshot of the live Lighthouse report showing the URL and all four scores |
| [lighthouse-mobile.html](lighthouse-mobile.html) | Full Lighthouse report for the live GitHub Pages site |
| [lighthouse-local.html](lighthouse-local.html) | Full Lighthouse report for the revised local build |
| [Activity_2 Perf Audit Discover Pangasinan.png](Activity_2%20Perf%20Audit%20Discover%20Pangasinan.png) | Preview of the live homepage in Chrome |

![Lighthouse mobile results for the live site](lighthouse-mobile.png)

To browse each individual check, download the HTML reports and open them in Chrome.

#### Improvements after the live audit

1. **Favicon:** the live page asked for `/favicon.ico` at the domain root and got a 404, which was logged as a console error under Best Practices. The page now links to its own `sun.svg` icon inside the Activity 2 folder.
2. **Responsive images:** each of the three destination cards now has a 640-pixel WebP version alongside the 800-pixel original, chosen with `srcset` and `sizes`. On mobile, the browser downloads the smaller file.

Cache lifetimes are set by GitHub Pages and can't be changed from the repository.

#### How to repeat the audit

1. Open the [live site](https://jmamaril6428.github.io/MIT-DRIVE/Activity%202/generated_site/) in Chrome.
2. Right-click → **Inspect** → **Lighthouse** tab.
3. Select **Navigation** mode and the **Mobile** device.
4. Tick Performance, Accessibility, Best Practices and SEO, then click **Analyze page load**.
5. Take a screenshot showing the URL and the four scores, and save it in this folder.

Lighthouse lab scores can shift slightly from run to run. They don't replace manual accessibility testing.
