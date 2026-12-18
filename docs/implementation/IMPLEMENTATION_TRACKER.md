# TalentIQ — Implementation Tracker

> **Note:** Future implementation phases MUST read this tracker before starting implementation. Features are marked complete only after API integration and acceptance testing are verified.

---

## Project Information

- **Project name:** TalentIQ
- **Frontend stack:** React 19, Vite 8, JavaScript, Tailwind CSS v4, React Router v7, TanStack Query v5, Axios, Supabase JS Auth, React Hook Form, Zod, Lucide React
- **Backend stack:** Python, FastAPI, Supabase PostgreSQL, Supabase Auth (existing, unmodified)
- **API base URL:** `http://127.0.0.1:8000/api/v1`
- **Current completed phase:** Phase 1 completed; Phase 2 code & static/contract verification completed (live Supabase end-to-end QA pending in connected runtime)
- **Current implementation status:** Phase 2 implemented and verified against backend OpenAPI/Pydantic contracts, Zod boundary tests, `oxlint`, and `vite build`

---

## Phase Overview

| Phase | Name | Status | Completion date |
|---|---|---|---|
| 0 | Foundation and API setup | Completed | Existing |
| 1 | Authentication and application shell | Completed | Existing |
| 2 | Profile, academic profile, skills and verification | Implemented (live E2E QA pending) | 2026-12-18 |
| 3 | Dashboard and career path | Not started | |
| 4 | ML predictions | Not started | |
| 5 | Resume studio and AI coach | Not started | |
| 6 | Assessments and mock interviews | Not started | |
| 7 | Job board and applications | Not started | |
| 8 | Recruiter workspace and ATS | Not started | |
| 9 | Talent directory, scheduler and messaging | Not started | |
| 10 | Admin and officer operations | Not started | |
| 11 | Quality assurance and release | Not started | |

---

## Phase 2 Detailed Checklist

- [x] 2.1 Personal profile (code + contract + schema validation verified; live authenticated reload test pending)
- [x] 2.2 Academic profile (code + contract + boundary validation verified; live authenticated create/update test pending)
- [x] 2.3 Skills management (code + contract + full-replacement payload verified; live authenticated reload test pending)
- [x] 2.4 Student verification (code + `VerificationSubmitRequest` contract + 409 conflict handling verified; live submission test pending)
- [x] 2.5 Officer/admin verification review (code + review queue/decision contract verified; live officer/admin review test pending)
- [ ] 2.6 Integration testing and acceptance (static build, lint, schema/error unit assertions, OpenAPI & FastAPI `TestClient` unauth checks passed; live authenticated browser E2E against Supabase DB pending network-enabled runtime)

### Subphase Records

#### Shared Shell, Guards, Error Normalization, and UI Primitives
- **Features implemented:** FastAPI `{ success: false, error: { code, message, details } }` normalization, React Hook Form server validation field mapping, toast notification provider, role-based route guard (`RequireRole`), responsive `AppShell` with role-filtered sidebar/mobile drawer, shared UI primitives (`Button`, `Card`, `FormField`, `Skeleton`, `EmptyState`, `ErrorState`, `PageHeader`, `StatusBadge`, `ConfirmDialog`).
- **Files created:**
  - `src/app/providers/toastContext.js`
  - `src/app/providers/ToastProvider.jsx`
  - `src/app/guards/RequireRole.jsx`
  - `src/app/layouts/AppShell.jsx`
  - `src/components/ui/Button.jsx`
  - `src/components/ui/Card.jsx`
  - `src/components/ui/FormField.jsx`
  - `src/components/ui/Skeleton.jsx`
  - `src/components/ui/EmptyState.jsx`
  - `src/components/ui/ErrorState.jsx`
  - `src/components/shared/PageHeader.jsx`
  - `src/components/shared/StatusBadge.jsx`
  - `src/components/shared/ConfirmDialog.jsx`
  - `src/lib/utils/formErrors.js`
  - `src/lib/utils/formatters.js`
- **Files modified:**
  - `src/lib/api/errors.js`
  - `src/main.jsx`
  - `src/app/App.jsx`
  - `src/features/dashboard/pages/DashboardPage.jsx`

#### 2.1 Personal Profile
- **Features implemented:** Fetch `GET /me`, display read-only account metadata (`role`, `account_status`, `created_at`, `updated_at`, and session/profile email if available), edit `full_name` (1–100 chars) and consent flags (`consent_save_history`, `consent_share_with_officers`) with clear explanations, submit via `PATCH /me`, invalidate `profileKeys.me()` and refresh `AuthProvider`.
- **Files created:**
  - `src/features/profile/api/profile.api.js`
  - `src/features/profile/hooks/profileKeys.js`
  - `src/features/profile/hooks/useProfile.js`
  - `src/features/profile/schemas/profile.schema.js`
  - `src/features/profile/components/PersonalProfileForm.jsx`
  - `src/features/profile/pages/PersonalProfilePage.jsx`
- **API endpoints integrated:** `GET /me`, `PATCH /me`
- **Contracts verified:** `ProfileUpdate` (`additionalProperties: false`, `full_name`, `consent_save_history`, `consent_share_with_officers`) verified against OpenAPI & `app/schemas/profile.py`.
- **Tests performed:** Zod boundary validation (`full_name` empty/whitespace/>100 chars), `oxlint`, `vite build`, FastAPI `TestClient` unauthenticated `GET /api/v1/me` 401 check.
- **Known issues / remaining work:** Live authenticated update + page reload verification against running Supabase DB.

#### 2.2 Academic Profile
- **Features implemented:** Student-only academic profile view/create/update via `GET /me/student-profile` and `PUT /me/student-profile`, empty state when `null`, 3 structured sections (Academic performance, Experience and practical work, Career readiness), strict 0–10 CGPA scale, decimal preservation for `cgpa` and `soft_skills_rating`, Yes/No selectors for `extracurricular_activities` and `placement_training`.
- **Files created:**
  - `src/features/profile/components/AcademicProfileForm.jsx`
  - `src/features/profile/pages/AcademicProfilePage.jsx`
- **API endpoints integrated:** `GET /me/student-profile`, `PUT /me/student-profile`
- **Contracts verified:** `StudentProfileUpsert` (all 10 required fields, `additionalProperties: false`) verified against OpenAPI & `app/schemas/profile.py`.
- **Tests performed:** Zod boundary checks (`cgpa` 0..10, `internships` 0..10 int, `projects` 0..20 int, `certifications` 0..20 int, `aptitude_score` 0..100 int, `soft_skills_rating` 0..5 float, `ssc_marks`/`hsc_marks` 0..100 int, `Yes`/`No` enums, empty string rejection), `oxlint`, `vite build`.
- **Known issues / remaining work:** Live authenticated create/update + reload verification against running Supabase DB.

#### 2.3 Skills Management
- **Features implemented:** Load grouped catalogue from `GET /skills`, load user selection from `GET /me/skills`, searchable & category-filtered skill picker using API-provided category keys, selected skills manager with proficiency selector (`1` Beginner, `2` Intermediate, `3` Advanced), remove action, reset, dirty-state indicator, and full-replacement save via `PUT /me/skills`.
- **Files created:**
  - `src/features/skills/api/skills.api.js`
  - `src/features/skills/hooks/skillsKeys.js`
  - `src/features/skills/hooks/useSkills.js`
  - `src/features/skills/schemas/skills.schema.js`
  - `src/features/skills/components/SkillCataloguePicker.jsx`
  - `src/features/skills/components/SelectedSkillsList.jsx`
  - `src/features/skills/pages/SkillsPage.jsx`
- **API endpoints integrated:** `GET /skills`, `GET /me/skills`, `PUT /me/skills`
- **Contracts verified:** `UserSkillsReplace` & `UserSkillItem` (`skill_id` UUID, `proficiency_level` 1..3), grouped catalogue response from `profile_service.list_skills_grouped`, and `user_skills` nested `skill_nodes` response from `ProfileRepository.get_user_skills`.
- **Tests performed:** Zod validation (`skills` array, UUID check, `proficiency_level` 1..3), `oxlint`, `vite build`.
- **Known issues / remaining work:** Live authenticated catalogue load, add/remove/proficiency replacement, and reload verification against running Supabase DB.

#### 2.4 Student University Verification
- **Features implemented:** Fetch current status via `GET /university/verify-request/me`, empty state when none exists, status card for `pending`/`approved`/`rejected` including reviewer `remarks`, verified submission form via `POST /university/verify-request` (`university_name`, `degree`, `student_id_number`, `batch_year`, `cgpa`), explicit `409 ALREADY_VERIFIED` conflict handling.
- **Files created:**
  - `src/features/verification/api/verification.api.js`
  - `src/features/verification/hooks/verificationKeys.js`
  - `src/features/verification/hooks/useVerification.js`
  - `src/features/verification/schemas/verification.schema.js`
  - `src/features/verification/components/VerificationStatusCard.jsx`
  - `src/features/verification/components/VerificationRequestForm.jsx`
  - `src/features/verification/pages/StudentVerificationPage.jsx`
- **API endpoints integrated:** `GET /university/verify-request/me`, `POST /university/verify-request`
- **Contracts verified:** `VerificationSubmitRequest` inspected directly in `app/api/v1/university.py` and OpenAPI (`university_name` 2..150, `degree` 2..120, `student_id_number` 2..60, `batch_year` 2010..2035, `cgpa` 0..10; no document upload supported).
- **Tests performed:** Zod boundary validation, 409 error envelope normalization assertion, `oxlint`, `vite build`.
- **Known issues / remaining work:** Live authenticated submission, pending/rejected/approved states, and 409 conflict verification against running Supabase DB.

#### 2.5 Officer/Admin Verification Review
- **Features implemented:** Role-restricted review page (`placement_officer`, `admin`), queue listing via `GET /university/verifications` with `status` filter (`""`, `pending`, `approved`, `rejected`), request detail panel displaying backend-returned fields, remarks textarea (max 500 chars), confirmation dialog before `POST /university/verifications/{student_id}/review` (`approved` / `rejected`), queue cache invalidation.
- **Files created:**
  - `src/features/verification/pages/VerificationReviewPage.jsx`
- **API endpoints integrated:** `GET /university/verifications`, `POST /university/verifications/{student_id}/review`
- **Contracts verified:** `VerificationReviewRequest` (`decision`: `"approved" | "rejected"`, `remarks`: `str | null` max 500) and `status` query alias verified in `app/api/v1/university.py` and OpenAPI.
- **Tests performed:** Zod review schema validation, `oxlint`, `vite build`.
- **Known issues / remaining work:** Live officer/admin queue filtering, approve/reject persistence, and unauthorized 403 testing against running Supabase DB.

---

## API Integration Record

| Feature | Method | Endpoint | Contract verified | Integrated | Tested |
|---|---|---|---|---|---|
| Personal profile | GET | `/me` | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Personal profile | PATCH | `/me` | Yes | Yes | Static/OpenAPI + Zod (live auth pending) |
| Academic profile | GET | `/me/student-profile` | Yes | Yes | Static/OpenAPI (live auth pending) |
| Academic profile | PUT | `/me/student-profile` | Yes | Yes | Static/OpenAPI + Zod (live auth pending) |
| Skills catalogue | GET | `/skills` | Yes | Yes | Static/OpenAPI (live auth pending) |
| User skills | GET | `/me/skills` | Yes | Yes | Static/OpenAPI (live auth pending) |
| User skills | PUT | `/me/skills` | Yes | Yes | Static/OpenAPI + Zod (live auth pending) |
| Student verification | POST | `/university/verify-request` | Yes | Yes | Static/OpenAPI + Zod + 409 check (live auth pending) |
| Student verification | GET | `/university/verify-request/me` | Yes | Yes | Static/OpenAPI (live auth pending) |
| Verification review | GET | `/university/verifications` | Yes | Yes | Static/OpenAPI (live auth pending) |
| Verification review | POST | `/university/verifications/{student_id}/review` | Yes | Yes | Static/OpenAPI + Zod (live auth pending) |

---

## Architecture Decisions

- **Error envelope compatibility (`src/lib/api/errors.js`):** Backend returns errors in `{ success: false, error: { code, message, details } }`. `normalizeApiError` now checks `payload.error` before falling back to top-level fields so 409 conflicts (`ALREADY_VERIFIED`) and 422 field-level validation `details` (`[{ field, message }]`) surface accurately.
- **Role-based frontend routing (`src/app/guards/RequireRole.jsx`):** Uses backend-resolved `role` from `AuthProvider` for UI route visibility and renders a clear access-denied screen when unauthorized, while leaving final authorization to FastAPI.
- **Application shell (`src/app/layouts/AppShell.jsx`):** Shared authenticated layout with responsive sidebar navigation, topbar, role badge, and sign-out control, keeping `/dashboard` as the default landing page for Phase 1 compatibility and organizing Phase 2 pages under `/app/*`.
- **Query key conventions:** Feature-scoped query key factories (`profileKeys`, `skillsKeys`, `verificationKeys`). Updating `/me` invalidates `profileKeys.me()` and syncs `AuthProvider` via `refreshProfile()`.
- **Form validation conventions:** React Hook Form + Zod with strict numeric preprocessing (blank inputs do not coerce to `0`) matching Pydantic constraints (`extra="forbid"`).

---

## Known Issues

- **Reference document filename note:** `TalentIQ_Backend_Technical_Reference_for_Claude.md` was not present in `TALENTIQ_Frontend/Main references/`; `TalentIQ_Frontend_Implementation_Specification.md` (and `.docx`) and the actual FastAPI backend source in `TALENTIQ_Backend-huzaifa-backend-improvements/` were inspected directly to verify all Phase 2 contracts.
- **Verification queue student identity fields:** `GET /university/verifications` returns rows from `student_verifications` (`id`, `student_id`, `university_name`, `degree`, `student_id_number`, `batch_year`, `cgpa`, `status`, `remarks`, `reviewed_by`, `created_at`) without joining `profiles` for student name or email. The UI displays only backend-returned fields (`student_id_number`, `student_id`, etc.) without fabricating names.
- **Backend JWT `ES256` / JWKS resolution fix (user-requested):** `app/core/security.py` previously checked `if settings.SUPABASE_JWT_SECRET:` before `SUPABASE_JWKS_URL`, forcing `HS256` even when Supabase issued `ES256` tokens (causing 401 on `/auth/me` and `/me` after login). Updated `decode_supabase_jwt` (upon explicit user request) to dispatch by JWT header `alg` (`HS256` vs `RS256`/`ES256` via JWKS) and handle `PyJWKClientError`.
- **Backend `maybe_single()` `NoneType` & CORS middleware order fix (user-requested):** `postgrest 2.28.3` returns `None` instead of `SingleAPIResponse(data=None)` when `.maybe_single().execute()` finds zero rows, causing `AttributeError: 'NoneType' object has no attribute 'data'` (500) on empty `GET /me/student-profile`, `GET /university/verify-request/me`, and other single-row lookups. Added `maybe_data()` in `app/repositories/supabase_client.py` across all `.maybe_single()` call sites, and moved `CORSMiddleware` registration after `@app.middleware("http")` in `app/main.py`.
- **Live Supabase end-to-end verification pending:** In the sandboxed execution environment, `db_reachable` is `false` (no outbound network to Supabase). All Phase 2 endpoints, schemas, error normalization, build, and lint checks are verified, while live authenticated browser roundtrips should be executed once running locally with Supabase network connectivity.
