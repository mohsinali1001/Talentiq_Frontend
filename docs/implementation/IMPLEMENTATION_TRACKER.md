# TalentIQ — Implementation Tracker

> **Note:** Future implementation phases MUST read this tracker before starting implementation. Features are marked complete only after API integration and acceptance testing are verified.

---

## Project Information

- **Project name:** TalentIQ
- **Frontend stack:** React 19, Vite 8, JavaScript, Tailwind CSS v4, React Router v7, TanStack Query v5, Axios, Supabase JS Auth, React Hook Form, Zod, Lucide React
- **Backend stack:** Python, FastAPI, Supabase PostgreSQL, Supabase Auth (existing, unmodified)
- **API base URL:** `http://127.0.0.1:8000/api/v1`
- **Current completed phase:** Phase 1 completed; Phases 2, 3, and 4 code & static/contract verification completed (live Supabase end-to-end QA pending in connected runtime)
- **Current implementation status:** Phase 4 implemented and verified against backend OpenAPI/Pydantic/ML metadata contracts, Zod boundary/cross-field tests, `oxlint`, and `vite build`

---

## Phase Overview

| Phase | Name | Status | Completion date |
|---|---|---|---|
| 0 | Foundation and API setup | Completed | Existing |
| 1 | Authentication and application shell | Completed | Existing |
| 2 | Profile, academic profile, skills and verification | Implemented (live E2E QA pending) | 2026-12-18 |
| 3 | Dashboard and career path | Implemented (live E2E QA pending) | 2026-12-19 |
| 4 | ML predictions | Implemented (live E2E QA pending) | 2026-12-19 |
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

## Phase 3 Detailed Checklist

- [x] 3.1 Student dashboard and career readiness (code + `GET /analytics/readiness` contract verified; live authenticated render test pending)
- [x] 3.2 Career roles catalogue and selector (code + `GET /career-path/roles` contract verified; live catalogue load test pending)
- [x] 3.3 Career path search and algorithm comparison (code + `POST /career-path/search` & `POST /career-path/compare` contracts + Zod schemas verified; live search/compare test pending)
- [x] 3.4 Placement what-if analysis (code + `POST /analytics/placement-what-if` contract + baseline isolation + Zod boundary validation verified; live simulation test pending)
- [ ] 3.5 Integration testing and acceptance (static build, lint, Zod schema/nested 422 assertions, OpenAPI & FastAPI `TestClient` 401 checks passed; live authenticated browser E2E against Supabase DB pending)

### Phase 3 Subphase Records

#### 3.1 Student Dashboard & Career Readiness
- **Features implemented:** Student welcome card (`StudentWelcomeSection`), official backend readiness overview (`ReadinessOverview` consuming `GET /analytics/readiness` without fabricating scores), separate profile setup progress checklist (`ProfileCompletionCard` combining `AuthProvider.profile`, `GET /me/student-profile`, `GET /me/skills`, `GET /university/verify-request/me`), data-driven next actions (`NextActionsSection`), and career preparation module links (`CareerPreparationOverview`) with `/app/student/dashboard` and `/dashboard` integration.
- **Files created:**
  - `src/features/dashboard/api/dashboard.api.js`
  - `src/features/dashboard/hooks/dashboardKeys.js`
  - `src/features/dashboard/hooks/useDashboard.js`
  - `src/features/dashboard/components/StudentWelcomeSection.jsx`
  - `src/features/dashboard/components/ReadinessOverview.jsx`
  - `src/features/dashboard/components/ProfileCompletionCard.jsx`
  - `src/features/dashboard/components/NextActionsSection.jsx`
  - `src/features/dashboard/components/CareerPreparationOverview.jsx`
  - `src/features/dashboard/components/StudentDashboardView.jsx`
  - `src/features/dashboard/pages/StudentDashboardPage.jsx`
- **Files modified:**
  - `src/features/dashboard/pages/DashboardPage.jsx`
- **API endpoints integrated:** `GET /analytics/readiness` (plus reused Phase 2 queries `useMyStudentProfileQuery`, `useMySkillsQuery`, `useMyVerificationQuery`).
- **Response contract verified:** `{ readiness_index, components: { profile_completeness, skills_coverage, mock_interview_avg, ats_match_avg }, counts: { skills, completed_interviews, applications }, next_steps }`.
- **Role permissions verified:** `student`, `admin` on `GET /analytics/readiness` (`DashboardPage` renders `StudentDashboardView` for `student`; `/app/student/dashboard` guarded by `RequireRole allowedRoles={["student"]}`).
- **Tests performed:** `oxlint`, `vite build`, FastAPI `TestClient` unauthenticated `GET /api/v1/analytics/readiness` 401 check.
- **Known issues / remaining work:** Live authenticated browser render with populated/empty student records.

#### 3.2 & 3.3 Career Roles, Path Search & Algorithm Comparison
- **Features implemented:** Active career role catalogue (`CareerRoleSelector`) with search filter, required skills & goal skill display, and `role.slug` selection; career path search form (`CareerPathSearchForm`) supporting `astar`, `ucs`, `bfs`, `greedy`; step-by-step path progression (`CareerPathResult`) showing `known_skills`, `skill_gap`, ordered `path`, `total_effort_weeks`, and backend `metrics`; side-by-side/responsive algorithm comparison (`AlgorithmComparison`).
- **Files created:**
  - `src/features/career-path/api/careerPath.api.js`
  - `src/features/career-path/hooks/careerPathKeys.js`
  - `src/features/career-path/hooks/useCareerPath.js`
  - `src/features/career-path/schemas/careerPath.schema.js`
  - `src/features/career-path/components/CareerRoleSelector.jsx`
  - `src/features/career-path/components/CareerPathSearchForm.jsx`
  - `src/features/career-path/components/CareerPathResult.jsx`
  - `src/features/career-path/components/AlgorithmComparison.jsx`
  - `src/features/career-path/pages/CareerPathPage.jsx`
- **API endpoints integrated:** `GET /career-path/roles`, `POST /career-path/search`, `POST /career-path/compare`
- **Contracts verified:** `CareerPathSearchRequest` (`role_slug`, `algorithm: "ucs" | "bfs" | "astar" | "greedy"`), `CareerPathCompareRequest` (`role_slug`), and actual `CareerService` response structures (`slug` in roles list, `role_slug` in requests, `status: "found" | "already_qualified" | "no_path"`).
- **Role permissions verified:** `student`, `admin` on `/app/student/career-path` and all 3 backend endpoints.
- **Tests performed:** Zod validation for `SUPPORTED_ALGORITHMS`, `careerPathSearchSchema`, `careerPathCompareSchema`, `oxlint`, `vite build`, FastAPI `TestClient` 401 checks.
- **Known issues / remaining work:** Live authenticated role loading, path search, and algorithm comparison verification.

#### 3.4 Placement What-If Analysis
- **Features implemented:** Dedicated `WhatIfAnalysisPage` (`/app/analytics/what-if`) with isolated local `baseline` and `simulated` form sections (`WhatIfFieldsGrid`), optional one-time initialization from `useMyStudentProfileQuery` for `student` without mutating cached baseline data or saved profiles, "Reset to baseline" control, and side-by-side comparison (`WhatIfComparisonResult`) displaying `predicted_label`, `positive_probability`, `probability_delta_pct`, `warnings`, `top_factors`, and backend `disclaimer`.
- **Files created:**
  - `src/features/career-path/components/WhatIfFieldsGrid.jsx`
  - `src/features/career-path/components/WhatIfComparisonResult.jsx`
  - `src/features/career-path/pages/WhatIfAnalysisPage.jsx`
- **Files modified (routing & shell):**
  - `src/app/App.jsx`
  - `src/app/layouts/AppShell.jsx`
- **API endpoints integrated:** `POST /analytics/placement-what-if`
- **Contracts verified:** `PlacementWhatIfRequest` (`baseline: PlacementPredictRequest`, `simulated: PlacementPredictRequest`, `extra="forbid"`) verified against `app/api/v1/analytics.py` and OpenAPI.
- **Role permissions verified:** `student`, `placement_officer`, `admin` on `/app/analytics/what-if` matching `require_roles("student", "placement_officer", "admin")`.
- **Tests performed:** Zod validation (`placementWhatIfSchema`), nested 422 field error mapping (`simulated.cgpa`), `oxlint`, `vite build`, FastAPI `TestClient` 401 check.
- **Known issues / remaining work:** Live authenticated simulation comparison and baseline-preservation check in browser.

---

## Phase 4 Detailed Checklist

- [x] 4.1 Placement prediction (schema-driven form + `PlacementPredictRequest` validation + warnings/disclaimer verified; live predict test pending)
- [x] 4.2 Attrition prediction demonstration (`_check_attrition_access` verified + 28-field schema-driven form + 5 cross-field rules + disclaimer verified; live predict test pending)
- [x] 4.3 Prediction history, filters and pagination (`type`, `from`, `to`, `page`, `page_size` contracts + date-range validation verified; live history test pending)
- [x] 4.4 Prediction detail, deletion and CSV export (`GET/DELETE /predictions/{id}` + Blob CSV export verified; live detail/delete/download test pending)
- [x] 4.5 Model metadata, integration and acceptance (`GET /models`, routing, guards, `oxlint`, `vite build`, Zod & `TestClient` 401 checks passed; live authenticated browser E2E pending)

### Phase 4 Subphase Records

#### 4.1 Placement Prediction
- **Features implemented:** Schema-driven `PlacementPredictionForm` fetched from `GET /placement/schema`, grouped into 3 UI sections, optional one-time prefill from `useMyStudentProfileQuery` for `student`, strict `PlacementPredictRequest` validation (`0–10` CGPA preserved as float), `POST /placement/predict`, persistent disclaimer (`PlacementDisclaimer`), and `PredictionOutcomeCard` displaying `predicted_label`, `positive_probability`, `probabilities`, `top_factors`, `warnings`, `model_version`, and `saved`.
- **Files created:**
  - `src/lib/utils/mlSchema.js`
  - `src/components/shared/SchemaFieldInput.jsx`
  - `src/components/shared/PredictionOutcomeCard.jsx`
  - `src/features/placement/api/placement.api.js`
  - `src/features/placement/hooks/placementKeys.js`
  - `src/features/placement/hooks/usePlacement.js`
  - `src/features/placement/schemas/placement.schema.js`
  - `src/features/placement/components/PlacementDisclaimer.jsx`
  - `src/features/placement/components/PlacementPredictionForm.jsx`
  - `src/features/placement/pages/PlacementPredictionPage.jsx`
- **API endpoints integrated:** `GET /placement/schema`, `POST /placement/predict`
- **Access verified:** `student`, `placement_officer`, `admin` via `require_roles("student", "placement_officer", "admin")` and `RequireRole`.
- **Tests performed:** `buildPlacementValidationSchema` boundary tests against `placement_v1.meta.json`, `oxlint`, `vite build`, FastAPI `TestClient` 401 check.
- **Known issues / remaining work:** Live authenticated prediction run + history persistence test.

#### 4.2 Attrition Prediction Demonstration
- **Features implemented:** Inspected `_check_attrition_access` in `app/api/v1/attrition.py` (requires authentication via `get_current_profile`; with `ATTRITION_OPEN_TO_ALL=False` in `.env`, restricted to `hr_demo` and `admin`). Built schema-driven `AttritionPredictionForm` from `GET /attrition/schema`, 6 logical sections across 28 fields, all 5 cross-field `superRefine` checks matching `AttritionPredictRequest`, prominent `AttritionDisclaimer`, and `PredictionOutcomeCard` output.
- **Files created:**
  - `src/features/attrition/api/attrition.api.js`
  - `src/features/attrition/hooks/attritionKeys.js`
  - `src/features/attrition/hooks/useAttrition.js`
  - `src/features/attrition/schemas/attrition.schema.js`
  - `src/features/attrition/components/AttritionDisclaimer.jsx`
  - `src/features/attrition/components/AttritionPredictionForm.jsx`
  - `src/features/attrition/pages/AttritionPredictionPage.jsx`
- **API endpoints integrated:** `GET /attrition/schema`, `POST /attrition/predict`
- **Access verified:** `hr_demo`, `admin` (when `ATTRITION_OPEN_TO_ALL=False`) via `_check_attrition_access` and `RequireRole`.
- **Tests performed:** `buildAttritionValidationSchema` against all 28 fields & 5 cross-field rules using `attrition_v1.meta.json`, `oxlint`, `vite build`, FastAPI `TestClient` 401 check.
- **Known issues / remaining work:** Live authenticated attrition demonstration test.

#### 4.3, 4.4 & 4.5 Prediction History, Detail, Delete, CSV Export & Model Metadata
- **Features implemented:** Paginated & filterable prediction history (`PredictionHistoryPage`, `PredictionHistoryFilters`, `PredictionHistoryTable`) sending exact query params (`type`, `from`, `to`, `page`, `page_size`) and reading `meta.{page, page_size, total}`; detail view (`PredictionDetailPage`, `PredictionDetailView`) showing probabilities, factors, warnings, and `input_snapshot`; delete confirmation (`PredictionDeleteDialog`) invalidating `predictionsKeys.all` & removing `detail`; CSV download via `downloadApiFile("/predictions/export", "talentiq_predictions.csv")`; active model registry panel (`ModelMetadataCard` via `GET /models`).
- **Files created:**
  - `src/features/predictions/api/predictions.api.js`
  - `src/features/predictions/hooks/predictionsKeys.js`
  - `src/features/predictions/hooks/usePredictions.js`
  - `src/features/predictions/schemas/predictions.schema.js`
  - `src/features/predictions/components/PredictionHistoryFilters.jsx`
  - `src/features/predictions/components/PredictionHistoryTable.jsx`
  - `src/features/predictions/components/PredictionDeleteDialog.jsx`
  - `src/features/predictions/components/PredictionExportButton.jsx`
  - `src/features/predictions/components/PredictionDetailView.jsx`
  - `src/features/predictions/components/ModelMetadataCard.jsx`
  - `src/features/predictions/pages/PredictionHistoryPage.jsx`
  - `src/features/predictions/pages/PredictionDetailPage.jsx`
- **Files modified (routing & dashboard links):**
  - `src/app/App.jsx`
  - `src/app/layouts/AppShell.jsx`
  - `src/features/dashboard/components/CareerPreparationOverview.jsx`
  - `src/features/dashboard/pages/DashboardPage.jsx`
- **API endpoints integrated:** `GET /predictions`, `GET /predictions/{prediction_id}`, `DELETE /predictions/{prediction_id}`, `GET /predictions/export`, `GET /models`
- **Tests performed:** `predictionHistoryFilterSchema` date-order validation, `oxlint`, `vite build`, FastAPI `TestClient` 401 checks.
- **Known issues / remaining work:** Live authenticated history filtering, detail, delete, CSV Blob download, and model registry rendering.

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

### Phase 3 Endpoints

| Feature | Method | Endpoint | Contract verified | Integrated | Tested |
|---|---|---|---|---|---|
| Career readiness | GET | `/analytics/readiness` | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Career roles | GET | `/career-path/roles` | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Career path search | POST | `/career-path/search` | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Algorithm comparison | POST | `/career-path/compare` | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Placement what-if | POST | `/analytics/placement-what-if` | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |

### Phase 4 Endpoints

| Feature | Method | Endpoint | Contract verified | Integrated | Tested |
|---|---|---|---|---|---|
| Placement schema | GET | `/placement/schema` | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Placement predict | POST | `/placement/predict` | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Attrition schema | GET | `/attrition/schema` | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Attrition predict | POST | `/attrition/predict` | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Prediction history | GET | `/predictions` (`type`, `from`, `to`, `page`, `page_size`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Prediction detail | GET | `/predictions/{prediction_id}` | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Delete prediction | DELETE | `/predictions/{prediction_id}` | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Export CSV | GET | `/predictions/export` | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Model registry | GET | `/models` | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |

---

## Architecture Decisions

- **Error envelope compatibility (`src/lib/api/errors.js`):** Backend returns errors in `{ success: false, error: { code, message, details } }`. `normalizeApiError` now checks `payload.error` before falling back to top-level fields so 409 conflicts (`ALREADY_VERIFIED`) and 422 field-level validation `details` (`[{ field, message }]`) surface accurately.
- **Role-based frontend routing (`src/app/guards/RequireRole.jsx`):** Uses backend-resolved `role` from `AuthProvider` for UI route visibility and renders a clear access-denied screen when unauthorized, while leaving final authorization to FastAPI.
- **Application shell (`src/app/layouts/AppShell.jsx`):** Shared authenticated layout with responsive sidebar navigation, topbar, role badge, and sign-out control, keeping `/dashboard` as the default landing page for Phase 1 compatibility and organizing Phase 2 pages under `/app/*`.
- **Query key conventions:** Feature-scoped query key factories (`profileKeys`, `skillsKeys`, `verificationKeys`). Updating `/me` invalidates `profileKeys.me()` and syncs `AuthProvider` via `refreshProfile()`.
- **Form validation conventions:** React Hook Form + Zod with strict numeric preprocessing (blank inputs do not coerce to `0`) matching Pydantic constraints (`extra="forbid"`).
- **Phase 3 Dashboard & Readiness separation:** `ReadinessOverview` renders only `GET /analytics/readiness` fields; `ProfileCompletionCard` is explicitly labeled "Profile setup progress" so checklist completion is never conflated with the official readiness index.
- **Career role slug & algorithm mapping:** `GET /career-path/roles` returns `slug` on each role object, which is passed as `role_slug` in `CareerPathSearchRequest` and `CareerPathCompareRequest`. Supported algorithms are strictly `["ucs", "bfs", "astar", "greedy"]`; all graph search runs exclusively on the backend.
- **What-If baseline isolation & routing:** `WhatIfAnalysisPage` is mounted at `/app/analytics/what-if` (`student`, `placement_officer`, `admin` per backend `require_roles`) separately from `/app/student/career-path` (`student`, `admin`). Simulation state lives in isolated React Hook Form state and never mutates `profileKeys.student()` cache or triggers `PUT /me/student-profile`.
- **Phase 4 dynamic schema-to-form & Zod strategy:** `buildSchemaValidation` in `src/lib/utils/mlSchema.js` consumes `fields` from `GET /placement/schema` and `GET /attrition/schema` and merges them with authoritative Pydantic boundaries (`PLACEMENT_CONSTRAINTS`, `ATTRITION_CONSTRAINTS`, plus `AttritionPredictRequest`'s 5 cross-field `superRefine` checks).
- **Attrition access control (`_check_attrition_access`):** Inspected `app/api/v1/attrition.py` — authentication is always required; with `ATTRITION_OPEN_TO_ALL=False`, access is restricted to `hr_demo` and `admin`. Frontend navigation and `RequireRole` restrict `/app/attrition/demo` to `["hr_demo", "admin"]`.
- **Prediction history, deletion & Blob CSV export:** `getPredictions` sends exact FastAPI query names (`type`, `from`, `to`, `page`, `page_size`) and preserves `response.meta` alongside `response.data`. Deletion requires `ConfirmDialog` and invalidates `predictionsKeys.all` + removes the detail cache. CSV export calls `downloadApiFile("/predictions/export", "talentiq_predictions.csv")` with `responseType: "blob"`.

---

## Known Issues

- **Reference document filename note:** `TalentIQ_Backend_Technical_Reference_for_Claude.md` was not present in `TALENTIQ_Frontend/Main references/`; `TalentIQ_Frontend_Implementation_Specification.md` (and `.docx`) and the actual FastAPI backend source in `TALENTIQ_Backend-huzaifa-backend-improvements/` were inspected directly to verify all Phase 2 contracts.
- **Verification queue student identity fields:** `GET /university/verifications` returns rows from `student_verifications` (`id`, `student_id`, `university_name`, `degree`, `student_id_number`, `batch_year`, `cgpa`, `status`, `remarks`, `reviewed_by`, `created_at`) without joining `profiles` for student name or email. The UI displays only backend-returned fields (`student_id_number`, `student_id`, etc.) without fabricating names.
- **Backend JWT `ES256` / JWKS resolution fix (user-requested):** `app/core/security.py` previously checked `if settings.SUPABASE_JWT_SECRET:` before `SUPABASE_JWKS_URL`, forcing `HS256` even when Supabase issued `ES256` tokens (causing 401 on `/auth/me` and `/me` after login). Updated `decode_supabase_jwt` (upon explicit user request) to dispatch by JWT header `alg` (`HS256` vs `RS256`/`ES256` via JWKS) and handle `PyJWKClientError`.
- **Backend `maybe_single()` `NoneType` & CORS middleware order fix (user-requested):** `postgrest 2.28.3` returns `None` instead of `SingleAPIResponse(data=None)` when `.maybe_single().execute()` finds zero rows, causing `AttributeError: 'NoneType' object has no attribute 'data'` (500) on empty `GET /me/student-profile`, `GET /university/verify-request/me`, and other single-row lookups. Added `maybe_data()` in `app/repositories/supabase_client.py` across all `.maybe_single()` call sites, and moved `CORSMiddleware` registration after `@app.middleware("http")` in `app/main.py`.
- **Backend `placement_what_if` save-history behavior (documented limitation):** In `app/api/v1/analytics.py`, `POST /analytics/placement-what-if` delegates to `ml_service.predict("placement", ...)` twice using `ctx.profile.get("consent_save_history")`. No backend modifications were made; the frontend never mutates `student_profiles` or `profileKeys.student()`.
- **Live Supabase end-to-end verification pending:** Phase 2, Phase 3, and Phase 4 live authenticated browser E2E checks against Supabase DB remain pending in a live connected browser session; static build, `oxlint`, Zod schema/cross-field assertions, OpenAPI verification, and FastAPI `TestClient` 401 checks passed.
