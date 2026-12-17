# PanHeritage Web Dashboard (Nuxt 3)

This is the admin dashboard for tourism staff. It uses Activity 1's design system (`assets/css/tokens.css`, `base.css` and `components.css`, copied verbatim) and Atomic components:

- `components/atoms`: AppIcon, AppButton
- `molecules`: HeritageCard, StatCard
- `organisms`: HeritageGrid, HeaderNavigation

```bash
npm install
npm run dev              # http://localhost:3000, expects the API at http://localhost:4000
npm run build            # SSR build
npm run generate:demo    # static, read-only demo for /MIT-DRIVE/final-project/ (no API needed)
```

**Pages:**

- `/login`
- `/`: stats, 4-week forecast, site grid
- `/sites`: search, category filter, admin table
- `/sites/:slug`: edit form; add `?view=1` for the read-only view

All data access goes through `composables/useHeritageSites.ts` and `useAuth.ts`, which are thin wrappers around `../shared/heritage-core.js`.

To publish the demo, copy `.output/public` to the repository-root folder `final-project/`.
