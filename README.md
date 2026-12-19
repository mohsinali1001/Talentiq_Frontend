# TalentIQ Frontend

React 19 + Vite 8 web application for **TalentIQ**, an AI-powered career readiness, skill assessment, job board, ATS recruitment, and placement intelligence platform backed by FastAPI and Supabase Auth/PostgreSQL.

## Tech Stack

- **UI & Build:** React 19, Vite 8, JavaScript, Tailwind CSS v4, Lucide React
- **Routing & State:** React Router v7, TanStack Query v5
- **Forms & Validation:** React Hook Form, Zod
- **HTTP & Auth:** Axios (`src/lib/api/client.js`), Supabase JS (`@supabase/supabase-js` for auth/session management only)
- **Lint & Testing:** Oxlint (`oxlint`), Node built-in test runner (`node --test`)

## Prerequisites

- Node.js 20+ (tested on Node v24.14.0) and npm
- Running TalentIQ FastAPI backend (`TALENTIQ_Backend-huzaifa-backend-improvements`)
- Supabase project URL and public anon key

## Installation & Environment Setup

1. Install dependencies:
   ```powershell
   npm install
   ```
2. Create `.env.local` from `.env.example`:
   ```powershell
   Copy-Item .env.example .env.local
   ```
3. Configure `.env.local`:
   - `VITE_API_BASE_URL` — FastAPI base URL (e.g., `http://127.0.0.1:8000/api/v1` for local development)
   - `VITE_SUPABASE_URL` — Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` — Supabase public anon key (never use the service-role key in frontend code)

For production deployments, see [`.env.production.example`](./.env.production.example) and configure variables in your hosting provider.

## Scripts

- **Development server:**
  ```powershell
  npm run dev
  ```
- **Linting:**
  ```powershell
  npm run lint
  # or: npx oxlint .
  ```
- **Automated unit, schema, routing, and security tests:**
  ```powershell
  npm test
  ```
- **Production build:**
  ```powershell
  npm run build
  ```
- **Preview production build locally:**
  ```powershell
  npm run preview
  ```

## Supported Roles & Access Summary

Authorization is enforced authoritatively by FastAPI; frontend `RequireRole` guards and sidebar navigation align with backend permissions:

| Role | Primary Capabilities |
|---|---|
| `student` | Student dashboard & readiness, personal & academic profile (`0–10` CGPA), skills catalogue, university verification request, career-path graph search & what-if simulation, ML placement predictions & history, Resume Studio & AI Career Coach, skill assessments & badges, mock interviews, job board/save/apply/applications, messages, notifications. |
| `recruiter` | Company profile (`GET/PUT /companies/me`), job creation/editing & AI description drafting, applicant pipeline, TF-IDF batch ranking, candidate comparison, single/bulk status updates, CSV export, CSP interview scheduler, recruiter overview analytics, messages, talent directory, notifications. |
| `placement_officer` | Officer/admin prediction summary, consented student placements (`GET /admin/students` — officer-only), verification review queue & approve/reject, skill nodes/edges/career-roles CRUD, recruiter/ATS & CSP scheduler workflows, placement what-if & predictor, messages, talent directory. |
| `hr_demo` | Attrition prediction demonstration (`/app/attrition/demo`), recruiter/company/ATS & CSP scheduler routes, messages, talent directory, notifications. |
| `admin` | User listing & role assignment (`GET /admin/users`, `PATCH /admin/users/{user_id}/role`), admin summary, verification review, skill/edge/career-role CRUD, plus cross-role access where backend `require_roles` explicitly includes `admin`. |

## Production Hosting & SPA Fallback

React Router uses client-side browser routing (`BrowserRouter`). Configure your hosting provider to rewrite unknown paths to `/index.html`:

- **Vercel:** Included via `vercel.json`.
- **Netlify:** Add `/* /index.html 200` to `public/_redirects`.
- **Nginx:** Configure `try_files $uri $uri/ /index.html;`.

## Known Limitations

- **Live Supabase End-to-End Browser Verification:** Static verification, lint, production build, automated schema/security/routing tests, and FastAPI `TestClient` contract checks are passing; live connected Supabase browser E2E testing across roles remains pending in an online connected runtime.
- **Backend Read/Feature Boundaries (preserved without backend modifications):**
  - `POST /assessments/start` is stateless (refreshing an active quiz restarts from the topic rather than persisting answers in `localStorage`).
  - `POST /coach/chat` persists messages server-side without a read-history endpoint (`CoachChatPage` is session-scoped).
  - `GET /jobs` returns `active` jobs only and no `DELETE /jobs/{job_id}` endpoint exists.
  - `GET /jobs/{job_id}/applications` returns `student_id` without joining candidate name/email, and no global applications list exists.
  - `RoleUpdateRequest` accepts `student`, `placement_officer`, `hr_demo`, and `admin` (not `recruiter`), and no audit-log or skill-edge list endpoint exists.
  - `GET /career-path/roles` restricts read access to `student` and `admin` (`403` for `placement_officer`).
