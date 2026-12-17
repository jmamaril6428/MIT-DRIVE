# ADR-003: API Design — REST + JSON, JWT (HS256) Access/Refresh Tokens, CORS + Helmet + Rate Limiting

**Date:** 2026-12-17  **Status:** Accepted  **Deciders:** Julius Cesar O. Mamaril

## Context

The Centralized API serves two clients with very simple, resource-shaped data: a list of heritage sites, one site, and one analytics summary. Tourists read anonymously, while tourism staff edit after signing in. The mobile app may be used on weak provincial signal, so responses should be small and cacheable. The course assesses API security as well as function.

## Decision

1. **REST over HTTPS with JSON bodies.**

   | Method & path | Access | Purpose |
   |---|---|---|
   | `GET /health` | public | Liveness probe for hosting / CI |
   | `GET /sites?q=&category=` | public | List + search (shared `filterSites`) |
   | `GET /sites/:slug` | public | One site |
   | `GET /photos/:file` | public | Static WebP photos |
   | `POST /auth/login` | public, auth-tier limit | Returns access + refresh tokens |
   | `POST /auth/refresh` | public, auth-tier limit | Rotates the token pair |
   | `POST /sites` | admin JWT | Create (422 when validation fails, 409 for a duplicate slug) |
   | `PUT /sites/:slug` | admin JWT | Partial update |
   | `DELETE /sites/:slug` | admin JWT | Delete (204) |
   | `GET /analytics/summary` | JWT | Totals, per-category counts, synthetic weekly views, 4-week forecast |

   Errors use one shape, `{ "error": "…", "details": [...] }`. The shared client turns this into `ApiError(status, message)` on both platforms.

2. **JWT, HS256 only.**
   - Access token: 1 hour, `typ: "access"`.
   - Refresh token: 7 days, `typ: "refresh"`, signed with a **different secret**.
   - Both tokens carry `iss = panheritage-api` and `aud = panheritage-clients`.
   - Verification pins `algorithms: ['HS256']`, so `alg: none` and algorithm-confusion tokens are rejected.
   - Each refresh returns a new pair (rotation).
   - The shared client retries a 401 **once** after refreshing, then logs out.

3. **Transport hardening on every response:**
   - `helmet()` sets security headers, with CORP `cross-origin` so the apps can load photos.
   - `cors()` allows only the origins listed in `CORS_ORIGINS`.
   - `express.json({ limit: '50kb' })`.
   - `x-powered-by` is disabled.
   - Two rate-limit tiers apply (see ADR-004).

## Consequences

### Positive
- Plain HTTP semantics are easy to test. Of the 19 automated tests (`npm test`), 14 cover the HTTP behaviour directly, including 401/403/404/409/422/429 paths.
- Responses can be cached by HTTP intermediaries. Public `GET`s need no token, which keeps the tourist app simple.
- Stateless tokens mean any API instance can verify a request without a session store.

### Negative
- Stateless refresh rotation **does not revoke** the previous refresh token: until it expires, an old one still works. A denylist or token-family store is the next hardening step (tracked in ADR-004).
- HS256 means the API both signs and verifies with a shared secret. If other services ever need to verify tokens, the API should move to RS256/EdDSA with a public JWKS.
- The dashboard needs two calls (`/sites` and `/analytics/summary`), where GraphQL would need one. At this data size, that cost is negligible.

### Neutral
- Versioning is implicit (v1). A `/v2` prefix would be added only when a breaking change is needed.

## Alternatives Considered

- **GraphQL.** Flexible queries and one endpoint. But three flat resources do not justify a schema, a resolver layer and query-cost limiting. HTTP caching and per-route rate limits are also harder to apply.
- **Server sessions with cookies only.** Simple for the web, but awkward for React Native, and it requires a shared session store across instances.
- **OAuth 2.0 / OIDC provider (e.g. Auth0).** The right choice for production staff accounts, but out of scope for a self-contained course submission. The token shape (`iss`, `aud`, `sub`, `role`) was chosen so that it can migrate cleanly to one later.
