# PanHeritage API

This is the Express 4 REST API for PanHeritage Connect: a Zero-Trust gate, JWT HS256 tokens (1 h access + 7 d rotating refresh), Helmet, a CORS allowlist and two rate-limit tiers. See [ADR-003](../docs/adr/ADR-003-api-design.md) and [ADR-004](../docs/adr/ADR-004-security-strategy.md).

```bash
npm install
npm run dev      # http://localhost:4000  (npm start for production)
npm run lint     # node --check on every module
npm test         # 19 tests: HTTP behaviour + shared core
```

| Route | Access |
|---|---|
| `GET /health`, `GET /sites?q=&category=`, `GET /sites/:slug`, `GET /photos/:file` | public |
| `POST /auth/login`, `POST /auth/refresh` | public (10 requests / 15 min) |
| `POST/PUT/DELETE /sites[/:slug]` | admin JWT |
| `GET /analytics/summary` | JWT (synthetic demo page views + linear forecast) |

**Configuration:** see `.env.example`.

- Development generates random JWT secrets per process and accepts the academic demo login `admin` / `PanHeritage2026!`.
- With `NODE_ENV=production`, the API refuses to start without `JWT_SECRET`, `JWT_REFRESH_SECRET` (each at least 32 characters) and `ADMIN_PASSWORD_HASH`.

Data is an in-memory store seeded from `src/data/heritage-sites.json` and reset on every restart.
