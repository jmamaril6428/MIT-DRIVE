# Students CRUD SPA — MITS02a Activity 4

**Author:** Julius Cesar O. Mamaril — MIT-25-1-SAS-0137  
**Course:** MITS02a — Advanced Web and Mobile Development  
**Instructor:** Prof. Arni-Rie Felix Tamayo

A responsive single-page application that performs full CRUD operations against the
`mits02a_node_api_sample` REST API (`/api/students`). Built with vanilla HTML, CSS, and
JavaScript — no build step required.

## Features
| Feature | Implementation |
|---|---|
| **List Students** | `GET /api/students` rendered as a responsive card grid with refresh |
| **View Student** | `GET /api/students/:id` in a profile modal; handles 404 gracefully |
| **Add Student** | Validated form → `POST /api/students` |
| **Edit Student** | Pre-filled form → `PUT /api/students/:id` (partial updates supported) |
| **Delete Student** | Confirmation modal → `DELETE /api/students/:id` (optimistic UI) |

### Technical
- `async` / `await` with `try`/`catch` for every API call
- Loading skeletons + spinners during requests, dismissible alerts for errors
- Client-side validation (required, length, numeric range 1–120)
- Fully responsive — mobile ≥ 320 px, tablet, desktop
- `AbortController` request timeout

## Run

### 1. Start the backend (sample Node API)
```bash
git clone https://github.com/arnirie/mits02a_node_api_sample.git
cd mits02a_node_api_sample
npm install
# create .env with DB_HOST / DB_USER / DB_PASSWORD / DB_NAME / PORT=3500
# import db_dump.sql into MySQL/MariaDB
npm start
```

### 2. Serve the SPA
```bash
cd spa
python3 -m http.server 5173
# open http://localhost:5173
```
The **API Base** field in the header can be changed at runtime to point to any deployment.
