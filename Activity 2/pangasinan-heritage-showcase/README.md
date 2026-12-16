### Pangasinan Heritage Digital Showcase

GitHub Pages target: https://jmamaril6428.github.io/MIT-DRIVE/Activity%202/generated_site/

Nuxt 3, Vue 3 and TypeScript render a single landing page at build time. Native links, jump navigation and expandable visitor tips work without JavaScript. CSS is inline, so the page does not depend on Jekyll serving underscore directories. The generated `_nuxt` files are retained. No Node runtime is needed on Pages.

#### Rebuild from this folder

Use Node 22.23 or newer in the Node 22 line and npm. Run `npm ci`, then `npm run dev` for development or `npm run build` for a conventional Nuxt build. Use the following for the static deliverable, not the conventional build:

```sh
npm run generate
# Preserve the previous generated_site outside the repo or start with a clean destination.
mkdir -p ../generated_site
cp -R .output/public/. ../generated_site/
npm run verify
```

`verify.mjs` starts a temporary loopback HTTP server and tests the copied files, encoded paths, internal anchors, landmarks’ content and image alternatives. Check keyboard focus, mobile layout and screen reader output manually before claiming WCAG conformance.

#### Files and content

- `data/heritage.ts`: typed stories, visitor tips, alternative text and provincial tourism source links. Edit here and regenerate.
- `app.vue` and `style.css`: semantic presentation and mobile-first layout.
- `public/photos/`: resized WebP photography from See Pangasinan: [islands and hero](https://seepangasinan.com/places/hundred-islands-national-park/), [lighthouse](https://seepangasinan.com/places/cape-bolinao-lighthouse/), [springs](https://seepangasinan.com/places/balungao-hot-and-cold-springs-and-hilltop-adventure/). Confirm reuse rights before public distribution.
- `nuxt.config.ts`: Nitro matches the decoded base during rendering; the serialization hook emits `%20` in public URLs. Only `/` is needed, not SPA fallbacks.
- `.output/public/`: generated artifact copied into the sibling `generated_site/` directory.
