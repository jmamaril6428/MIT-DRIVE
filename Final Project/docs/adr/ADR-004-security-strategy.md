# ADR-004: Security Strategy — Zero-Trust by Default, Tiered Rate Limits, No Secrets in Source

**Date:** 2026-12-17  **Status:** Accepted  **Deciders:** Julius Cesar O. Mamaril

## Context

Final Project requirement B asks for a Zero-Trust design and rate limiting on the API. The realistic threats to a provincial heritage CMS are:

- defacement of public content through an unauthenticated write;
- credential stuffing against the admin login;
- scraping and denial-of-service against a small free-tier API;
- leaked secrets in a public GitHub repository (this repository is public).

## Decision

1. **Zero-Trust request gate: private by default.**
   - `api/src/middleware/auth.js` defines an explicit `PUBLIC_ROUTES` allowlist (method + exact path regex): `GET /health`, `GET /sites`, `GET /sites/:slug`, `GET /photos/:file`, and `POST /auth/login|refresh`.
   - `zeroTrustGate` is mounted **before** all routers. Any request not on the list must present a valid HS256 access token.
   - A newly added route is therefore protected automatically. Making a route public is a deliberate, reviewable one-line change.
   - Writes additionally require `role: admin` through `requireRole('admin')`. Authentication alone is not authorisation.
   - Network location is never trusted. Localhost, the dashboard origin and the mobile app all go through the same checks.
2. **Rate-limit tiers** (`express-rate-limit` v7, per client IP, `draft-7` `RateLimit` headers, JSON 429 body). `trust proxy = 1` keeps IPs correct behind one proxy hop.

   | Tier | Routes | Limit | Rationale |
   |---|---|---|---|
   | Auth | `/auth/*` | 10 requests / 15 min | Slows credential stuffing; verified by an automated test that expects 429 on the 11th attempt |
   | General | everything else | 100 requests / 15 min | Enough for a tourist browsing; stops naive scraping |

   Both limits can be overridden with `RATE_LIMIT_AUTH` / `RATE_LIMIT_GENERAL`.
3. **No secrets in source.**
   - `JWT_SECRET` and `JWT_REFRESH_SECRET` come from the environment.
   - In development, a random 48-byte secret is generated per process. With `NODE_ENV=production`, the API **refuses to start** without secrets of at least 32 characters and a bcrypt `ADMIN_PASSWORD_HASH`.
   - `.env` is git-ignored; only `.env.example` (blank secrets) is committed.
   - **Disclosed exception:** the academic demo password (`admin` / `PanHeritage2026!`) appears in `config.js` and the README so the instructor can log in without setup. It works only outside production, it is labelled as a demo, and it is stored and compared only as a bcrypt hash.
4. **Defence in depth on input and output:**
   - Helmet headers, a CORS origin allowlist, and a 50 KB JSON body limit.
   - Unknown fields are rejected by `validateSite`, and strings are trimmed and length-capped.
   - Slugs are restricted to `[a-z0-9-]`.
   - Errors never echo stack traces.
5. **Client side:**
   - Web tokens are stored in `SameSite=Strict`, `Secure` (in production builds) cookies with matching lifetimes (1 h / 7 d).
   - The mobile tourist app needs no credentials at all: it uses public routes only.
   - The GitHub Pages demo contains **no** token and no API URL that accepts writes.

## Consequences

### Positive
- Forgetting to protect a new endpoint fails closed. The automated test `zero-trust: writes and analytics require a valid token` guards this.
- Brute-forcing the admin password is limited to 40 guesses per hour per IP.
- A clone of this public repository contains nothing that grants access to a production deployment.

### Negative
- The web cookies are readable by JavaScript (not `httpOnly`), so an XSS bug could steal a token. The current mitigation is Vue's default output escaping (no `v-html` is used); Helmet's CSP protects API responses, not the dashboard pages. **Next steps:** add a CSP to the Nuxt app, and move tokens behind a Nuxt server proxy with `httpOnly` cookies.
- The in-memory rate limiter does not share counters across instances. A Redis store is required before horizontal scaling.
- Stateless refresh rotation does not revoke old refresh tokens (see ADR-003).

### Neutral
- There is a single admin account with no MFA. That is acceptable for a demo, and an external identity provider (OIDC) is the documented production path.

## Alternatives Considered

- **Perimeter model (trust everything behind a VPN / internal network).** Rejected: the mobile clients are on the public internet by design, and perimeter trust fails as soon as one host is compromised.
- **Per-route opt-in auth (`router.post('/', auth, …)` only).** Common, but it fails *open* when a developer forgets the middleware. The allowlist gate fails closed.
- **API keys embedded in the mobile app.** Rejected: anything shipped in an app bundle is public. Public reads need no key, and writes need a user token.
