# ADR-002: Architecture Pattern — JAMstack + Backend-for-Frontend + Atomic Design

**Date:** 2026-12-17  **Status:** Accepted  **Deciders:** Julius Cesar O. Mamaril

## Context

The brief requires JAMstack, BFF and Atomic Design patterns. In practice, the system has to:

- serve fast public content (Activity 2's Lighthouse 99 performance score is the baseline to keep);
- let authenticated staff edit content;
- give a phone app the data it needs over unreliable provincial mobile signal;
- stay hostable for free on GitHub (Pages and Actions) during the course.

## Decision

1. **JAMstack (JavaScript, APIs, Markup).**
   - The dashboard demo is pre-rendered markup on GitHub Pages's CDN: `nuxt generate` writes one HTML shell per route, including `/sites/hundred-islands`.
   - All dynamic behaviour goes through the API.
   - With the API running, the same Nuxt code renders server-side instead.
2. **Backend-for-Frontend, implemented as a shared client layer plus one small API.**
   - `api/` is a single Express service shaped around the two clients' screens:
     - `GET /sites` feeds both the dashboard grid and the mobile Home tab;
     - `GET /analytics/summary` returns dashboard-ready totals and the forecast in one round trip.
   - Each client also has a thin *client-side BFF* (`web/composables/useHeritageSites.ts`, `mobile/src/services/api.ts`). These adapt the shared repository to the platform:
     - web: demo mode and reactive state;
     - mobile: emulator base URL and offline seed fallback.
   - Splitting into two separate BFF servers was judged unnecessary at three sites and one admin role. The route modules are separated so the split stays cheap later.
3. **Atomic Design**, continued from Activity 1:
   - Atoms: `AppIcon`, `AppButton`;
   - Molecules: `HeritageCard`, `StatCard`;
   - Organisms: `HeritageGrid`, `HeaderNavigation`;
   - Templates: `layouts/default.vue`;
   - Pages: `pages/*.vue`.
   - Mobile mirrors the molecules (`HeritageCard.tsx`, `SearchBar.tsx`) with the same tokens.

```
Browser (Nuxt) ─┐                         ┌─ heritage-sites.json (seed)
                ├─ shared/heritage-core ──┤
Phone (Expo) ───┘     (client + rules)    └─ Express API (same rules) ── in-memory store
```

## Consequences

### Positive
- The public demo needs no server, so it costs nothing to host and is cached by the CDN.
- The client and validation rules live in one place: the API's `PUT /sites/:slug` and the dashboard's demo save both call `validateSite`.
- The component hierarchy matches Activity 1's, so reviewers can trace each component back to the design system.

### Negative
- The static demo cannot write to a real database. Edits persist only in the browser tab, and the UI says so.
- A single API serving both clients means a breaking change to `/sites` affects both clients at once. The shared client is versioned with the repository to reduce this risk.

### Neutral
- The in-memory store resets on restart. That is fine for a course demo, and ADR-005 records the path to a persistent store.

## Alternatives Considered

- **Monolithic SSR app (Nuxt server routes as the API).** Fewer moving parts, but the mobile app would then depend on the web deployment, and Pages cannot host server routes.
- **Two dedicated BFF services (web-BFF and mobile-BFF).** This is the textbook BFF, but it duplicates auth and rate-limit code for three records. It was deferred.
- **Headless CMS (e.g. Strapi, Sanity).** Faster content editing, but it hides the security and API design work the course assesses.
