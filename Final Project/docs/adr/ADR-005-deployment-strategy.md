# ADR-005: Deployment Strategy — GitHub Actions CI, GitHub Pages for Web, Container-Ready API, Expo for Mobile

**Date:** 2026-12-17  **Status:** Accepted  **Deciders:** Julius Cesar O. Mamaril

## Context

Final Project requirement D asks for an automated pipeline and a cloud-native strategy (serverless, containers or edge). Constraints:

- The repository `jmamaril6428/MIT-DRIVE` already publishes Activities 1–5 through GitHub Pages's **legacy "deploy from branch" mode** (`main`, `/`). For example, Activity 2 is live at `/MIT-DRIVE/Activity%202/generated_site/`. Those URLs must not break.
- No paid hosting is available for the course.
- The mobile app must be reviewable without an app-store release.

## Decision

1. **CI on GitHub Actions** — `.github/workflows/final-project-ci.yml` at the repository root, since GitHub only runs workflows from there. In this submission, the file lives in `Final Project/.github/workflows/`, because the pushing automation lacked GitHub's `workflows` permission. It becomes active once copied to the repository root.
   - Triggers: `push` and `pull_request` to `main` that touch `Final Project/**` (or the workflow itself), plus manual `workflow_dispatch`.
   - Jobs (Node 22, `npm ci` with lock-file caching):
     - `lint-api`: `node --check` on every module, plus 19 `node:test` tests.
     - `build-web`: `nuxt build` (SSR), then `generate:demo` (static Pages build), uploaded as an artifact.
     - `build-mobile`: `tsc --noEmit`, then `npx expo export --platform web`.
     - `deploy-web`: runs only on `main` after all three jobs pass, using `actions/upload-pages-artifact@v3` and `actions/deploy-pages@v4`.
2. **Web hosting — GitHub Pages CDN (edge static hosting)** at `https://jmamaril6428.github.io/MIT-DRIVE/final-project/`.
   - The demo build uses `app.baseURL = /MIT-DRIVE/final-project/`.
   - It uses `buildAssetsDir = assets/` rather than `_nuxt/`, because Jekyll (the legacy Pages builder) drops underscore folders.
   - It pre-renders one HTML shell per route, because Pages has no SPA fallback inside a sub-folder.
   - **Because the repository uses legacy Pages,** the generated demo is also committed to the repo-root folder `final-project/`. That folder is the deploy output, not source; it lives outside `Final Project/web`, whose build output stays git-ignored. The legacy builder serves it with zero configuration, and Activities 1–5 are unaffected.
   - The `deploy-web` job assembles the **whole repository** plus the fresh demo into the Pages artifact. If the Pages source is later switched to *GitHub Actions*, existing activity URLs keep working. Until then, that job is marked `continue-on-error`, because `deploy-pages` is rejected while the source is "branch".
3. **API — container-ready, hosting documented as future scope.**
   - The Express API is stateless: JWT auth, configuration from the environment, `/health` for probes, and `PORT` honoured.
   - It can run unchanged as a container on **Fly.io** or **Railway** (`fly launch` / `railway up` with `NODE_ENV=production`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `ADMIN_PASSWORD_HASH`, `CORS_ORIGINS`).
   - It is **not deployed** in this submission. Free tiers require a payment card, and an in-memory store is not production data. Until it is deployed, the public web demo runs in read-only demo mode with bundled seed data.
4. **Mobile — Expo.**
   - Reviewers run `npx expo start` and scan the QR code with **Expo Go**.
   - CI proves the bundle compiles through the web export.
   - Store binaries would use EAS Build (`eas build -p android --profile preview`); that is not run here.

```
git push main ─► GitHub Actions ─┬─ lint-api (19 tests)
                                 ├─ build-web ──► Pages artifact ─► deploy-pages (when source = Actions)
                                 └─ build-mobile (expo export)
repo-root final-project/ ───────────────► legacy Pages build ─► /MIT-DRIVE/final-project/
API container (documented) ─────────────► Fly.io / Railway  (future)
Expo Go / EAS ──────────────────────────► tourists' phones
```

## Consequences

### Positive
- Every change to the Final Project is linted, tested and built on clean runners before it can reach `main`.
- The web demo is live on a global CDN at no cost, and earlier activities keep their URLs.
- The API needs no code changes to move into a container platform.

### Negative
- Two publishing paths exist (the committed `final-project/` folder and the Actions artifact). After switching Pages to Actions, the committed folder can be deleted.
- The committed demo must be regenerated (`npm run generate:demo`, then copy `.output/public` to `final-project/`) whenever the web UI changes. CI does not commit it back automatically, to avoid bot pushes to `main`.
- With no hosted API, reviewers of the live URL see demo data only. Full CRUD requires running the API locally (README §5).

### Neutral
- Mobile distribution through Expo Go is suitable for academic review, but not for public tourists.

## Alternatives Considered

- **Switch Pages to "GitHub Actions" immediately and deploy only `Final Project/web/.output/public`.** Simplest, but it would replace the whole Pages site and take Activities 1–5 offline.
- **Vercel / Netlify for the web.** Excellent Nuxt support, but it adds a second hosting account and splits the course portfolio across domains.
- **Serverless functions (AWS Lambda / Netlify Functions) for the API.** A good fit for bursty traffic. It was deferred because the in-memory store would reset on every cold start; it becomes viable once a managed database is added.
