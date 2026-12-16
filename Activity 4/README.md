# Activity 4 — CRUD Web Application with REST APIs

**Student:** Julius Cesar O. Mamaril — MIT-25-1-SAS-0137  
**Course:** MITS02a — Advanced Web and Mobile Development  
**Instructor:** Prof. Arni-Rie Felix Tamayo

## Folder Layout
```
Activity 4/
├── README.md
├── 2026 Activity 4.pdf
├── mits02a_node_api_sample/              ← Backend (cloned from arnirie/mits02a_node_api_sample)
├── Screenshots of API endpoint verification/
│   ├── 00_api_verification.png           ← all endpoints (GET/POST/PUT/DELETE, 200/201/400/404)
│   └── 01–08_*.png                       ← SPA walkthrough
└── student_crud_app/                     ← Frontend SPA source code
    ├── index.html
    ├── styles.css
    ├── app.js
    └── README.md
```

## Endpoints consumed
| Method | Path | Purpose |
|---|---|---|
| GET    | `/api/students`     | List all students (200) |
| GET    | `/api/students/:id` | Retrieve one (200 / 404) |
| POST   | `/api/students`     | Create (201) — requires `first_name`, `last_name`, `age` |
| PUT    | `/api/students/:id` | Update (200 / 404) — partial updates supported |
| DELETE | `/api/students/:id` | Remove (200 / 404) |

## Features (student_crud_app)
- **List / Refresh** — responsive card grid + client-side search
- **View** — profile modal (handles 404 gracefully)
- **Add** — validated form (required, age 1–120)
- **Edit** — pre-filled form → `PUT` (partial update)
- **Delete** — confirmation modal, optimistic UI with rollback on error
- All API calls use `async`/`await` with `try`/`catch`, loading skeletons, friendly error alerts, `AbortController` timeout
- Responsive: mobile ≥ 320 px, tablet, desktop

## Run locally

### 1. Backend
```bash
cd "Activity 4/mits02a_node_api_sample"
npm install
# .env  →  PORT=3500  DB_HOST=localhost  DB_USER=root  DB_PASSWORD=...  DB_NAME=api_db
# import db_dump.sql into MySQL/MariaDB
npm start                              # http://localhost:3500
```

### 2. Frontend SPA
```bash
cd "Activity 4/student_crud_app"
python3 -m http.server 5173
# browse http://localhost:5173
```
The **API Base** field in the header can be changed at runtime.

## Deliverables mapping
| Brief item | Location |
|---|---|
| **(1) Screenshots of API endpoint verification** | `Screenshots of API endpoint verification/` |
| **(2) Source Code** | `student_crud_app/` (frontend) + `mits02a_node_api_sample/` (backend) |
