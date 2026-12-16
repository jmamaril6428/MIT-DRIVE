### 2.3 · Mobile Lighthouse audit

The [GitHub Pages showcase](https://jmamaril6428.github.io/MIT-DRIVE/Activity%202/generated_site/) at commit `5faa578` exceeded all four targets. Lighthouse 12.8.2 ran in Chrome using mobile navigation mode and simulated throttling on 16 December 2026.

| Category | Target | Live GitHub Pages | Revised local build |
|---|---:|---:|---:|
| Performance | ≥ 80 | 99 | 100 |
| Accessibility | ≥ 85 | 100 | 100 |
| Best Practices | ≥ 85 | 96 | 100 |
| SEO | ≥ 90 | 100 | 100 |

![Live Lighthouse report showing the URL and four category scores](lighthouse-mobile.png)

#### Evidence

- 10:00 UTC · [Live HTML report](lighthouse-mobile.html) · [Screenshot](lighthouse-mobile.png)
- 10:04 UTC · [Local HTML report after fixes](lighthouse-local.html)

Download the HTML files and open them in Chrome to explore individual checks. The local scores are not a second measurement of GitHub Pages.

#### What changed

The live page requested `/favicon.ico` from the domain root and received a 404. The revised page links to its own sun icon under the Activity 2 path. The three destination cards now offer 640-pixel WebP versions alongside the 800-pixel originals. The local mobile run loaded all three smaller images and reported no console errors. Cache lifetimes remain controlled by the host.

#### Repeat the live check

Open the showcase in Chrome, then select DevTools → Lighthouse → Navigation → Mobile. Enable the four categories above and analyze the page. Save the HTML report and capture the URL and scores together. Lab results vary by run and do not replace manual accessibility testing.
