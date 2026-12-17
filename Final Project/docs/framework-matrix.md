# Framework Decision Matrix — PanHeritage Connect

**Date:** 2026-12-17 · **Author:** Julius Cesar O. Mamaril · **Related:** [ADR-001](adr/ADR-001-framework-selection.md)

This is the Final Project's qualitative decision matrix (requirement A). I compared four candidates for the two client platforms against seven criteria. These criteria come from what PanHeritage Connect actually has to do: a content dashboard for provincial tourism staff, a phone app for tourists, and continuity with Activities 1–5.

## Scoring scale

| Score | Meaning |
|---|---|
| 5 | Excellent fit for this project |
| 4 | Good fit, minor trade-offs |
| 3 | Acceptable, needs workarounds |
| 2 | Weak fit, real cost to this project |
| 1 | Poor fit |

These scores are **my qualitative judgement**, not benchmarks. The only measured numbers are in the "Evidence" column: the bundle sizes of the builds in this repository on 2026-12-17.

## Web layer (admin dashboard)

| Criterion | Nuxt 3 | Next.js 14 | Evidence / reasoning |
|---|:---:|:---:|---|
| Bundle Size | **4** | 3 | The Nuxt demo build ships 15 JS chunks: 256,865 bytes raw, 94,301 bytes gzipped (measured). Vue's runtime is smaller than React + React DOM. Next.js was not built for this project, so I made no measured comparison. |
| TypeScript First | **4** | 5 | Both are first-class. Next.js has slightly richer type inference across the App Router. Nuxt generates route and auto-import types (`.nuxt/tsconfig.json`), and `typescript.strict` is on. |
| SSR / SSG | **5** | 5 | Both do SSR, SSG and hybrid. Nuxt's `ssr` flag let one codebase produce an SSR dashboard (with the live API) and a static GitHub Pages demo. |
| Ecosystem Maturity | 4 | **5** | Next.js has the larger ecosystem. Nuxt's (Nitro, `useCookie`, `useState`, route middleware) covered every need here without extra packages. |
| Learning Curve | **5** | 3 | Vue Single File Components and `<script setup>` were already used in Activities 1–2. The App Router and React Server Components would have been new. |
| Code-share with Partner Platform | 4 | **5** | Next.js + React Native share React itself. Nuxt shares **framework-agnostic JS** instead (`shared/heritage-core.js`), which still gives ≥70% shared logic (see README §4). |
| Activity 1 Continuity | **5** | 2 | Activity 1 delivered a `nuxt.config.ts.example`, Atomic Vue component names and CSS tokens. Activity 2 shipped a Nuxt 3 SSG site. Switching to Next.js would discard both. |
| **Total (/35)** | **31** | 28 | |

## Mobile layer (tourist app)

| Criterion | React Native (Expo) | Flutter | Evidence / reasoning |
|---|:---:|:---:|---|
| Bundle Size | 3 | 3 | The Expo web export bundle is 835,576 bytes raw, 228,102 bytes gzipped (measured). Both frameworks ship a runtime; native store binaries were not built in this project. |
| TypeScript First | **5** | 2 | Expo templates are TypeScript. Flutter uses Dart, a second language that the web team (one student) would also have to maintain. |
| SSR / SSG | 3 | 2 | Not central for a phone app. Expo can still statically export a web build (used in CI). Flutter web output is a canvas app and is weaker for crawlable content. |
| Ecosystem Maturity | **5** | 5 | Both are mature. React Navigation, Safe Area Context and Expo SDK modules covered tabs, stacks and images. |
| Learning Curve | **4** | 2 | JSX and hooks are close to Vue's component model and use the same language. Flutter would require learning Dart, widgets and state packages. |
| Code-share with Partner Platform | **5** | 1 | RN imports `shared/heritage-core.js` directly (Metro `watchFolders`). Flutter cannot import JavaScript, so the client, validation and forecasting would have to be rewritten in Dart. |
| Activity 1 Continuity | **4** | 2 | Activity 1 tokens are mirrored in `mobile/src/theme/tokens.ts`. Seed data and photos are reused unchanged. |
| **Total (/35)** | **29** | 17 | |

## Final choice

> **Web: Nuxt 3 (31/35) · Mobile: React Native with Expo (29/35) · Shared: plain ES-module business core**

- Nuxt 3 wins on continuity and learning curve. The one criterion where Next.js clearly leads (code-share with RN) is neutralised by keeping the shared logic framework-agnostic.
- React Native wins decisively because Flutter cannot reuse the JavaScript core, and that would break the ≥70% shared-logic requirement.
- Under this pairing, the backend (Express on Node 22) runs the **same** `shared/heritage-core.js` for validation, filtering and analytics. Three runtimes therefore enforce one set of rules.
