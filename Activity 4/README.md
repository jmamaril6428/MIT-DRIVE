# Activity 4 — CRUD Web Application with REST APIs

**Student:** Julius Cesar O. Mamaril — MIT-25-1-SAS-0137  
**Course:** MITS02a — Advanced Web and Mobile Development  
**Instructor:** Prof. Arni-Rie Felix Tamayo

## Overview
A responsive single-page application (SPA) that performs full CRUD operations against the
Node.js REST API sample (`https://github.com/arnirie/mits02a_node_api_sample`).
Built with vanilla HTML / CSS / JavaScript (no build step) so it can be served from any
static host.

## Structure
```
Activity 4/
├── README.md                ← this file
├── spa/                     ← source code (Deliverable 2)
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── README.md
└── screenshots/             ← verification + app UI (Deliverable 1)
    ├── 00_api_verification.png
    ├── 01_list_desktop.png
    ├── 02_add_form.png
    ├── 03_after_create.png
    ├── 04_detail_view.png
    ├── 05_edit_form.png
    ├── 06_delete_confirm.png
    ├── 07_after_delete.png
    └── 08_mobile_list.png
```

## Endpoints consumed
| Method | Path | Purpose |
|---|---|---|
| GET    | `/api/students`     | List all students (200) |
| GET    | `/api/students/:id` | Retrieve one (200 / 404) |
| POST   | `/api/students`     | Create (201); requires `first_name`, `last_name`, `age` |
| PUT    | `/api/students/:id` | Update (200 / 404); partial updates supported |
| DELETE | `/api/students/:id` | Remove (200 / 404) |

All calls are made with `async` / `await` inside `try` / `catch`, with request-timeout
`AbortController`, loading indicators, user-friendly error alerts, and client-side
validation before submission.

## Features
- **List** — responsive card grid with refresh and client-side search
- **View** — profile modal (handles 404 gracefully)
- **Add** — validated form (required fields, age 1–120)
- **Edit** — pre-filled form sending `PUT` (partial update)
- **Delete** — confirmation modal with optimistic UI and rollback on error
- **Responsive** — mobile ≥ 320 px, tablet, desktop

## Run locally

### 1. Backend (sample Node API)
```bash
git clone https://github.com/arnirie/mits02a_node_api_sample.git
cd mits02a_node_api_sample
npm install
# .env
#   PORT=3500
#   DB_HOST=localhost  DB_USER=root  DB_PASSWORD=...  DB_NAME=api_db
# import db_dump.sql into MySQL/MariaDB
npm start                                   # → http://localhost:3500
```

### 2. Frontend SPA
```bash
cd "Activity 4/spa"
python3 -m http.server 5173
# browse http://localhost:5173
```
The **API Base** field in the header can be changed at runtime.

## Deliverables mapping
| Brief item | Location |
|---|---|
| **(1) Screenshots of API endpoint verification** | `screenshots/00_api_verification.png` (all 7 calls incl. 404 and 400) |
| **(2) Source Code** | `spa/` (SPA) — pointed at the sample Node API |
