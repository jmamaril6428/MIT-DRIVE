# ADR-001: Framework Selection — Nuxt 3 (web) and React Native / Expo (mobile)

**Date:** 2026-12-17  **Status:** Accepted  **Deciders:** Julius Cesar O. Mamaril

## Context

PanHeritage Connect needs two clients:

- a **responsive admin dashboard**, so Pangasinan provincial tourism staff can maintain the content for Hundred Islands, Cape Bolinao Lighthouse and Balungao Hot Springs;
- a **cross-platform mobile app**, so tourists can browse those sites on their phones.

The Final Project brief asks for React or Vue on the web, Flutter or React Native on mobile, and at least 70% shared business logic between the two.

The project also continues earlier work:

- Activity 1 produced a Vue/Nuxt-oriented Atomic Design system (tokens, `heritage-card`, `heritage-grid`, `site-header` with container queries) and a `nuxt.config.ts.example`.
- Activity 2 shipped that design as a Nuxt 3 static site that scored 99/100/96/100 in Lighthouse (mobile).

The whole system is built by one developer, so every extra language or toolchain is a real cost.

## Decision

1. **Web:** Nuxt 3 (Vue 3, `<script setup>`, TypeScript strict).
   - Runs SSR when the live API is available.
   - Builds as a client-side static demo (`ssr: false`) for GitHub Pages.
2. **Mobile:** React Native through **Expo** (SDK 58, TypeScript), using React Navigation bottom tabs plus native stacks.
3. **Shared logic:** a framework-agnostic ES module, `shared/heritage-core.js`. All three runtimes (Nuxt, Expo/Metro and the Express API) import it directly. It is deliberately neither Vue nor React code.

The scored comparison is in the matrix below and in more detail in [`../framework-matrix.md`](../framework-matrix.md).

| Criterion | Nuxt 3 | Next.js 14 | React Native | Flutter |
|---|:---:|:---:|:---:|:---:|
| Bundle size | 4 | 3 | 3 | 3 |
| TypeScript | 4 | 5 | 5 | 2 |
| Ecosystem | 4 | 5 | 5 | 5 |
| Learning curve | 5 | 3 | 4 | 2 |
| Code-share with partner platform | 4 | 5 | 5 | 1 |
| SSR / SSG | 5 | 5 | 3 | 2 |
| Community / Activity 1 continuity | 5 | 2 | 4 | 2 |
| **Total (/35)** | **31** | 28 | **29** | 17 |

Scores are qualitative (1 = poor fit, 5 = excellent fit for this project). Measured bundle sizes from this repository:

- Nuxt demo: 94,301 bytes of gzipped JavaScript.
- Expo web export: 228,102 bytes gzipped.

## Consequences

### Positive
- The Activity 1 CSS (`tokens.css`, `base.css`, `components.css`) is used **verbatim** in `web/assets/css/`, so the dashboard visibly continues the showcase.
- The same JavaScript module runs in the browser, in Hermes/JSC on phones, and in Node. Validation and analytics rules therefore cannot drift between platforms.
- One language (TypeScript/JavaScript) across the whole repository, and one `npm` workflow in CI.

### Negative
- The UI layer is **not** shared: Vue components on web, React components on mobile. The Atomic Design concepts are mirrored, but the components are re-implemented.
- Nuxt and Expo cannot share React-specific hooks. The shared core therefore exposes plain functions and factories, and each platform adds a thin reactive wrapper.

### Neutral
- Expo's managed workflow hides most native configuration. Building store binaries (EAS) is documented, but this project does not run it (see ADR-005).

## Alternatives Considered

- **Next.js 14 + React Native.** This would share React itself and maximise component reuse. It was rejected because it throws away Activity 1–2 continuity and brings in the App Router and Server Components learning curve.
- **Flutter (mobile).** It renders consistently, but Dart cannot import `heritage-core.js`. The client, validation and forecasting would need to be rewritten, which fails the ≥70% sharing goal.
- **Ionic / Capacitor wrapping the Nuxt app.** This gives maximum reuse, but the brief names Flutter or React Native, and a web view gives a weaker native feel for the tourist app.
