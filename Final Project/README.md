# PanHeritage Connect

**A dual-platform heritage system for Pangasinan: a Nuxt 3 admin dashboard, a React Native (Expo) tourist app, and one secure Centralized API.**
MITS02a Advanced Web and Mobile Development · Final Project · 2026-12-17

---

## Submission Files

| File | Description |
|---|---|
| [PANHERITAGE CONNECT PROJECT DOC.pdf](PANHERITAGE%20CONNECT%20PROJECT%20DOC.pdf) | Full project documentation (24 pages): scope, ADRs, framework matrix, C4 diagrams, shared logic, features, API, AI forecast, CI/CD, security, testing, user guide, limitations |
| [panheritage-connect.apk](panheritage-connect.apk) | Android app (package `ph.edu.psu.panheritage`, v1.0.0, Android 7.0+, debug-signed, 37.9 MB) |
| [Web Link and Accounts.txt](Web%20Link%20and%20Accounts.txt) | Live web link, demo accounts and known issues |
| Live web demo | https://jmamaril6428.github.io/MIT-DRIVE/final-project/ |

---

## 1. Executive Summary

Content about Pangasinan's attractions is scattered across social media posts and static pages, and nobody owns keeping it current. As a result:

- tourists on weak provincial signal get outdated or slow pages;
- provincial tourism staff have no single place to update a site's description, visitor tip or photo caption.

**PanHeritage Connect** solves this with one source of truth served to two audiences:

- **Tourism Admins** sign in to a responsive web dashboard. There they see totals, per-category counts and a 4-week page-view forecast, and they edit the three featured sites: **Hundred Islands National Park (Alaminos)**, **Cape Bolinao Lighthouse (Bolinao)** and **Balungao Hot Springs (Balungao)**.
- **Tourists** browse, search and open those same sites in a mobile app. If the API cannot be reached, the app falls back to a bundled offline copy.
- Both clients use one **Centralized API**: Express, Zero-Trust gate, JWT, and rate limits.

**Continuity with Activities 1–5.**

- The dashboard uses Activity 1's `tokens.css`, `base.css` and `components.css` **verbatim**: Sea/Gold/Slate tokens, `heritage-card`, `heritage-grid` and `site-header` container queries.
- Its components follow the same Atomic Design levels.
- The site stories, visitor tips, alt text and photos are those published in Activity 2, which scored 99/100/96/100 in Lighthouse (mobile).
- Activities 3–5 remain untouched in their own folders.

**AI / predictive feature (requirement C):** `forecastVisits()` fits a least-squares linear trend to the weekly page-view series and projects 4 weeks ahead. The series is **synthetic demo data, not official tourism arrivals**, and the UI and API label it as such.

## 2. System Architecture

The architecture is JAMstack + Backend-for-Frontend + Atomic Design ([ADR-002](docs/adr/ADR-002-architecture-pattern.md)):

- The web demo is pre-rendered markup on the GitHub Pages CDN.
- Dynamic data comes from a REST API shaped around the two clients' screens.
- A single framework-agnostic module, `shared/heritage-core.js`, holds the business rules. It is imported by **all three** runtimes: Nuxt, Expo/Metro and Express.

| Diagram | What it shows |
|---|---|
| [System context](docs/diagrams/system-context.svg) | Tourist, Tourism Admin, Instructor → PanHeritage Connect → GitHub Pages CDN / GitHub Actions |
| [Container diagram](docs/diagrams/container-diagram.svg) | Web Dashboard (Nuxt 3), Mobile App (Expo), Centralized API (Express), Data Store, shared core |
| [Deployment diagram](docs/diagrams/deployment-diagram.svg) | Repo → Actions → Pages; API container path (future); Expo Go / EAS |

```
Final Project/
├── api/        Express API (Zero-Trust gate, JWT, rate limits, 19 tests)
├── web/        Nuxt 3 dashboard (Atomic components, Activity 1 CSS)
├── mobile/     Expo / React Native tourist app
├── shared/     heritage-core.js — business logic used by api, web and mobile
├── docs/       adr/ (5 ADRs), diagrams/ (3 SVG), framework-matrix.md
└── .github/workflows/final-project-ci.yml   (copy to repo-root .github/workflows/ to activate)
```

## 3. Technology Stack

| Component | Technology | Version | Rationale |
|---|---|---|---|
| Web dashboard | Nuxt 3 (Vue 3, TypeScript strict) | Nuxt 3.21, Vue 3.5 | Continues Activity 1–2; SSR with the API, static demo for Pages ([ADR-001](docs/adr/ADR-001-framework-selection.md)) |
| Mobile app | React Native via Expo, React Navigation 7 | Expo SDK 58, RN 0.88, React 19.3 | Same language as the web; imports the shared JS core directly |
| API | Node.js + Express | Node 22, Express 4.22 | Small, well-understood REST server ([ADR-003](docs/adr/ADR-003-api-design.md)) |
| Auth | jsonwebtoken (HS256), bcryptjs | — | Access 1 h + rotating refresh 7 d; hashed admin password |
| Security middleware | helmet 8, cors, express-rate-limit 7 | — | Headers, origin allowlist, two rate-limit tiers ([ADR-004](docs/adr/ADR-004-security-strategy.md)) |
| Shared logic | Plain ES module `shared/heritage-core.js` | — | Runs unchanged in the browser, Hermes and Node |
| Tests | `node:test` + supertest | — | 19 tests, no extra framework |
| CI/CD | GitHub Actions, GitHub Pages | — | Free, same place as the code ([ADR-005](docs/adr/ADR-005-deployment-strategy.md)) |

## 4. Shared Business Logic Strategy (≥70%)

The two client wrappers below contain only platform glue; every rule lives in `shared/heritage-core.js`.

**Shared** (`shared/heritage-core.js`):

- `createHeritageClient`: HTTP calls, error model, one-time 401 → refresh → retry;
- `createHeritageRepository`: live API vs demo/offline seed, local edits;
- `createSessionManager`: login, token rotation, logout over any key/value storage;
- `validateSite`, `sanitizeSite`, `slugify`, `filterSites`, `sortSites`;
- `summarize`, `buildAnalytics`, `forecastVisits`;
- `formatDate` (en-PH, Asia/Manila), `photoUrl`, `ApiError`.

**Platform-specific:**

- `web/composables/useHeritageSites.ts` and `useAuth.ts`: Vue `useState` / `useCookie` reactivity and routing on 401.
- `mobile/src/services/api.ts`: base-URL choice (Android emulator `10.0.2.2`, `EXPO_PUBLIC_API_BASE` for a phone), a 4-second request timeout, bundled offline photos, and enabling the offline fallback.

**Measured** (non-blank, non-comment lines, 2026-12-17):

| File | Lines of logic |
|---|---:|
| `shared/heritage-core.js` (shared) | 204 |
| `web/composables/useHeritageSites.ts` + `useAuth.ts` (web-only) | 51 + 24 = 75 |
| `mobile/src/services/api.ts` (mobile-only) | 32 |

**Results:**

- **Web data/auth logic:** 204 / (204 + 75) = **73% shared**.
- **Mobile data logic:** 204 / (204 + 32) = **86% shared**.
- **Combined client logic:** 204 / (204 + 107) = **66%** if the shared module is counted once.

This figure counts business/data logic only. UI components are intentionally platform-native (Vue vs React Native) and are excluded.

The Express API also imports the same validation, filtering and analytics functions, so a rule changed once is enforced everywhere.

## 5. How to Run Locally

**Prerequisites:** Node.js 20+ (22 recommended) and npm. For the phone, install the Expo Go app.

```bash
# 1) API — http://localhost:4000
cd "Final Project/api"
npm install
cp .env.example .env        # optional in development; required values in production
npm run dev                 # or: npm start
npm test                    # 19 tests

# 2) Web dashboard — http://localhost:3000
cd "../web"
npm install
npm run dev                 # NUXT_PUBLIC_API_BASE=http://localhost:4000 by default
# Static Pages demo build:  npm run generate:demo

# 3) Mobile app — Expo
cd "../mobile"
npm install
npx expo start              # press w for web, a for Android emulator, or scan the QR in Expo Go
# On a real phone, point the app at your computer's LAN IP:
#   EXPO_PUBLIC_API_BASE=http://192.168.x.x:4000 npx expo start
#   (add that origin to CORS_ORIGINS only if you use the web build)
```

**Demo sign-in (academic demonstration only):** `admin` / `PanHeritage2026!`

- This works only when `NODE_ENV` is not `production`.
- Production requires `ADMIN_PASSWORD_HASH`, `JWT_SECRET` and `JWT_REFRESH_SECRET` from the environment ([ADR-004](docs/adr/ADR-004-security-strategy.md)).

## 6. CI/CD Pipeline

> **Activation status (2026-12-17):** the workflow is committed at `Final Project/.github/workflows/final-project-ci.yml`. GitHub only *runs* workflows from the repository-root `.github/workflows/`, and the automation that pushed this submission was not allowed to write there (the GitHub App lacks the `workflows` permission). **To activate CI, copy the file to `.github/workflows/final-project-ci.yml` at the repository root** (on GitHub: *Add file → Create new file*, then paste). CI has therefore **not run on GitHub yet**. The same steps were run locally on a clean copy: 19/19 tests passed, and the web build and Expo export both succeeded.

Once activated, the workflow runs on push and pull requests to `main` that touch `Final Project/**`, and can also be started manually. All jobs use Node 22 with `npm ci` and lock-file caching.

| Job | Steps |
|---|---|
| `lint-api` | `npm run lint` (`node --check` on every module) · `npm test` (19 tests) |
| `build-web` | `npm run build` (SSR) · `npm run generate:demo` · upload artifact |
| `build-mobile` | `npx tsc --noEmit` · `npx expo export --platform web` |
| `deploy-web` | `main` only, after all three jobs pass: assembles the whole Pages site plus the fresh demo, then `actions/deploy-pages@v4` |

`deploy-web` is `continue-on-error`, because the repository's Pages source is currently **"Deploy from branch"** (legacy), and `deploy-pages` only works after **Settings → Pages → Source → GitHub Actions** ([ADR-005](docs/adr/ADR-005-deployment-strategy.md)).

## 7. Deployment

- **Web (live demo):** https://jmamaril6428.github.io/MIT-DRIVE/final-project/
  - This is a static, read-only demo build served from the repo-root `final-project/` folder by the existing Pages setup.
  - Choose **"Open read-only demo"** on the sign-in page. Edits stay in that browser tab.
  - Full CRUD against the real API requires running §5 locally.
- **API:** container-ready (stateless, environment-configured, `/health`). Fly.io / Railway hosting is documented as **future scope** and is not deployed.
- **Mobile:** Android APK [`panheritage-connect.apk`](panheritage-connect.apk), built with Gradle (`expo prebuild` + `assembleRelease`) and signed with a debug key, so it is fine for side-loading but not for Google Play. The three sites and their photos are bundled, so the app works offline; if it cannot reach an API within 4 seconds it shows the offline copy. For development, run `npx expo start` in `mobile/` and use Expo Go. No EAS-hosted build has been published.

## 8. Architecture Decision Records

| ADR | Title | Status |
|---|---|---|
| [ADR-001](docs/adr/ADR-001-framework-selection.md) | Framework Selection — Nuxt 3 and React Native / Expo | Accepted |
| [ADR-002](docs/adr/ADR-002-architecture-pattern.md) | Architecture Pattern — JAMstack + BFF + Atomic Design | Accepted |
| [ADR-003](docs/adr/ADR-003-api-design.md) | API Design — REST, JWT HS256, CORS + Helmet + Rate Limit | Accepted |
| [ADR-004](docs/adr/ADR-004-security-strategy.md) | Security Strategy — Zero-Trust, Rate-Limit Tiers, No Secrets in Source | Accepted |
| [ADR-005](docs/adr/ADR-005-deployment-strategy.md) | Deployment Strategy — GitHub Actions, Pages, Container-Ready API, Expo | Accepted |

Supporting document: [Framework decision matrix](docs/framework-matrix.md). Result: Nuxt 3 scored 31/35 and React Native 29/35.

## 9. Image Credits

The photos are the same three WebP images used in Activity 2 (640 × 427).

| Site | Source |
|---|---|
| Hundred Islands National Park | [See Pangasinan — Hundred Islands National Park](https://seepangasinan.com/places/hundred-islands-national-park/) |
| Cape Bolinao Lighthouse | [See Pangasinan — Cape Bolinao Lighthouse](https://seepangasinan.com/places/cape-bolinao-lighthouse/) |
| Balungao Hot Springs | [See Pangasinan — Balungao Hot and Cold Springs and Hilltop Adventure](https://seepangasinan.com/places/balungao-hot-and-cold-springs-and-hilltop-adventure/) |

These images are reused from Activity 2 for academic purposes; reuse rights have not yet been confirmed with the publisher. Visit counts and weekly page views in this project are **synthetic demo values**. No ratings, fees, opening hours or bookings are presented.

## 10. Student Information

| | |
|---|---|
| Student | Julius Cesar O. Mamaril |
| Student ID | MIT-25-1-SAS-0137 |
| Course | MITS02a Advanced Web and Mobile Development |
| Instructor | Arni-Rie Felix Tamayo |
| Institution | Pangasinan State University, School of Advanced Studies |
| Date | 2026-12-17 |
