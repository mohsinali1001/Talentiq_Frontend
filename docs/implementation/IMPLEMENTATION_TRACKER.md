# TalentIQ — Implementation Tracker

> **Note:** Future implementation phases MUST read this tracker before starting implementation. Features are marked complete only after API integration and acceptance testing are verified.

---

## Project Information

- **Project name:** TalentIQ
- **Frontend stack:** React 19, Vite 8, JavaScript, Tailwind CSS v4, React Router v7, TanStack Query v5, Axios, Supabase JS Auth, React Hook Form, Zod, Lucide React
- **Backend stack:** Python, FastAPI, Supabase PostgreSQL, Supabase Auth (existing, unmodified)
- **API base URL:** `http://127.0.0.1:8000/api/v1`
- **Current completed phase:** Phase 1 completed; Phases 2–10 implemented and verified via static, contract, automated `node --test`, `oxlint`, FastAPI `TestClient`, and `vite build` checks; Phase 11 QA & release preparation completed for offline/contract scope (live authenticated Supabase browser E2E QA pending in connected runtime)
- **Current implementation status:** Phase 11 QA & release preparation verified (`npm test` 14/14 passed, `oxlint` 0 errors / 1 pre-existing warning on 241 files, `vite build` clean, cross-phase `TestClient` 401/403 matrix passed; live Supabase E2E pending)

---

## Phase Overview

| Phase | Name | Status | Completion date |
|---|---|---|---|
| 0 | Foundation and API setup | Completed | Existing |
| 1 | Authentication and application shell | Completed | Existing |
| 2 | Profile, academic profile, skills and verification | Implemented (live E2E QA pending) | 2026-12-18 |
| 3 | Dashboard and career path | Implemented (live E2E QA pending) | 2026-12-19 |
| 4 | ML predictions | Implemented (live E2E QA pending) | 2026-12-19 |
| 5 | Resume studio and AI coach | Implemented (live E2E QA pending) | 2026-12-19 |
| 6 | Assessments and mock interviews | Implemented (live E2E QA pending) | 2026-12-19 |
| 7 | Job board and applications | Implemented (live E2E QA pending) | 2026-12-19 |
| 8 | Recruiter workspace and ATS | Implemented (live E2E QA pending) | 2026-12-19 |
| 9 | Talent directory, scheduler and messaging | Implemented (live E2E QA pending) | 2026-12-19 |
| 10 | Admin and officer operations | Implemented (live E2E QA pending) | 2026-12-19 |
| 11 | Quality assurance and release | Partially completed (static, unit, contract & release checks passed; live Supabase E2E pending) | 2026-12-19 |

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

## Phase 5 Detailed Checklist

- [x] 5.1 PDF resume upload and parsing (`POST /resume/parse` multipart `file` + 10 MB PDF check + separate parsed/extracted views verified; live PDF parse test pending)
- [x] 5.2 Raw resume text parsing (`POST /resume/parse-text` + `ResumeTextParseRequest` 30..100,000 char validation verified; live text parse test pending)
- [x] 5.3 ATS resume scoring (`POST /resume/ats-score` + `ATSScoreRequest` + actual response rendering + disclaimer verified; live ATS scoring test pending)
- [x] 5.4 AI resume bullet improvement (`POST /coach/improve-bullet` + `BulletImproveRequest` + side-by-side & copy-only controls verified; live bullet test pending)
- [x] 5.5 AI career coach chat and integration QA (`POST /coach/chat` + `CoachChatRequest` + session-only conversation state + `oxlint`, `vite build`, Zod & `TestClient` 401 checks passed; live coach test pending)

### Phase 5 Subphase Records

#### 5.1 & 5.2 Resume Studio (PDF Upload & Raw Text Parsing)
- **Features implemented:** Mode switcher (`Upload PDF` vs `Paste Resume Text`) preserving inputs across switches, drag-and-drop PDF selector (`ResumeUpload`) enforcing `.pdf` and 10 MB (`MAX_RESUME_BYTES`) limit with multipart `FormData` field `file`, raw text parser (`ResumeTextInput`) enforcing `30..100,000` chars, structured `ParsedResumeView` (contact info, `skills`, `sections`), separate `ExtractedResumeText` with clipboard copy and explicit "Use in ATS Scorer" transfer via React Router `location.state`.
- **Files created:**
  - `src/features/resume/api/resume.api.js`
  - `src/features/resume/hooks/resumeKeys.js`
  - `src/features/resume/hooks/useResume.js`
  - `src/features/resume/schemas/resume.schema.js`
  - `src/features/resume/components/ResumeUpload.jsx`
  - `src/features/resume/components/ResumeTextInput.jsx`
  - `src/features/resume/components/ParsedResumeView.jsx`
  - `src/features/resume/components/ExtractedResumeText.jsx`
  - `src/features/resume/pages/ResumeStudioPage.jsx`
- **API endpoints integrated:** `POST /resume/parse`, `POST /resume/parse-text`
- **Contracts verified:** `POST /resume/parse` returns `{ parsed, extracted_text }`; `POST /resume/parse-text` (`ResumeTextParseRequest`: `resume_text` 30..100,000) returns `parsed` object directly.
- **Tests performed:** `validatePdfFile`, `resumeTextParseSchema`, `oxlint`, `vite build`, FastAPI `TestClient` 401 checks.
- **Known issues / remaining work:** Live authenticated PDF upload & text parsing against running backend.

#### 5.3 ATS Resume Scoring
- **Features implemented:** `ATSScorePage` (`/app/resume/ats-score`) and `ATSScoreForm` matching `ATSScoreRequest` (`resume_text`, `job_title`, `job_description`, `required_skills` array), optional explicit transfer from Resume Studio, `ATSScoreResult` rendering backend-returned `overall_score`, `tier`, `breakdown`, `matched_skills`, `missing_skills`, `strengths`, `weaknesses`, and `recommendations` without invented thresholds, plus persistent ATS disclaimer.
- **Files created:**
  - `src/features/resume/components/ATSScoreForm.jsx`
  - `src/features/resume/components/ATSScoreResult.jsx`
  - `src/features/resume/pages/ATSScorePage.jsx`
- **API endpoint integrated:** `POST /resume/ats-score`
- **Contracts verified:** `ATSScoreRequest` (`additionalProperties: false`, `resume_text` 30..100,000, `job_title` 2..150, `job_description` 20..30,000, `required_skills: list[str]`) and `score_resume_against_job` response shape.
- **Tests performed:** `atsScoreFormSchema`, `parseSkillsInput`, `oxlint`, `vite build`, FastAPI `TestClient` 401 check.
- **Known issues / remaining work:** Live authenticated ATS scoring roundtrip.

#### 5.4 & 5.5 AI Bullet Improver & AI Career Coach Chat
- **Features implemented:** `BulletImproverPage` (`/app/resume/bullet-improver`) and `ResumeBulletImprover` matching `BulletImproveRequest` (`bullet` 10..500, `target_role` 2..120), side-by-side original vs `improved_options`, copy controls, and explicit local editable draft scratchpad. `CoachChatPage` (`/app/coach`), `CoachMessageList`, `CoachMessage`, and `CoachComposer` matching `CoachChatRequest` (`message` 2..2,000, optional `job_id` exposed only for `recruiter`, `placement_officer`, `hr_demo`, `admin`), rendering `{ reply, role }` in session-only React state with retry support and AI limitation notice.
- **Files created:**
  - `src/features/coach/api/coach.api.js`
  - `src/features/coach/hooks/coachKeys.js`
  - `src/features/coach/hooks/useCoach.js`
  - `src/features/coach/schemas/coach.schema.js`
  - `src/features/coach/components/ResumeBulletImprover.jsx`
  - `src/features/coach/pages/BulletImproverPage.jsx`
  - `src/features/coach/components/CoachMessage.jsx`
  - `src/features/coach/components/CoachMessageList.jsx`
  - `src/features/coach/components/CoachComposer.jsx`
  - `src/features/coach/pages/CoachChatPage.jsx`
- **Files modified (routing & navigation):**
  - `src/app/App.jsx`
  - `src/app/layouts/AppShell.jsx`
  - `src/features/dashboard/components/CareerPreparationOverview.jsx`
  - `src/features/dashboard/pages/DashboardPage.jsx`
- **API endpoints integrated:** `POST /coach/improve-bullet`, `POST /coach/chat`
- **Tests performed:** `bulletImproveSchema`, `coachChatSchema`, `oxlint`, `vite build`, FastAPI `TestClient` 401 checks.
- **Known issues / remaining work:** Live authenticated bullet improvement and coach chat verification.

---

## Phase 6 — Skill Assessments, Verified Badges & Mock Interviews

- **Status:** Implemented (live authenticated Supabase E2E QA pending in connected browser)
- **Verified Backend Contract Record (OpenAPI + source inspection):**
  - `GET /assessments/topics` (public, no auth): returns `[{ topic, question_count }]` (`python`, `fastapi`, `sql`, `machine-learning`; 3 questions each; no `description` field).
  - `POST /assessments/start` (`student`, `admin`; `StartQuizRequest`, `extra="forbid"`): `topic` (`2..60` chars); returns `{ topic, questions: [{ id, question, options }] }` (stateless — no server-side quiz session ID or resume endpoint).
  - `POST /assessments/submit` (`student`, `admin`; `SubmitQuizRequest`, `extra="forbid"`): `topic` (`2..60`), `answers: dict[int, int]` (`minProperties: 1`); returns `{ id?, user_id, topic, score_pct, correct_count, total_questions, passed, created_at? }` (`passed = score_pct >= 66.7`; no per-question explanations returned).
  - `GET /assessments/my-badges` (`student`, `admin`): returns `{ badges: string[], attempts: [...] }`.
  - `POST /interviews/start` (`student`, `admin`; `201`, `StartInterviewRequest`, `extra="forbid"`): `target_role` (`2..120`), `skills` (`string[]`), `num_questions` (`3..12`, default `6`), `difficulty` (`easy|medium|hard|mixed`, default `mixed`); returns `interview_sessions` record with `id`, `target_role`, `questions`, `status: "in_progress"`, `overall_score`, `rating`, `created_at`.
  - `POST /interviews/{session_id}/answer` (`student`, `admin`; `SubmitAnswerRequest`, `extra="forbid"`): `question_id` (`int >= 1`), `answer_text` (`1..10000`); returns `{ question_id, score, feedback, strengths, improvements, matched_keywords }` and marks session `"completed"` when all questions are answered.
  - `GET /interviews/history/me` (`student`, `admin`): returns user's `interview_sessions` array ordered newest first.
  - `GET /interviews/{session_id}` (`student`, `admin`): returns `{ session, answers }` (404 if missing or unowned).
- **Subphases:**
  - [x] `6.1` Public & authenticated assessment topics catalogue (`PublicLayout`, `AssessmentTopicsPage`, `AssessmentTopicCard`, `AssessmentTopicList`)
  - [x] `6.2` Start quiz mutation & validation (`startQuizSchema`, `useStartQuizMutation`, duplicate-submit protection)
  - [x] `6.3` Question-by-question quiz flow & graceful refresh fallback (`QuizSessionPage`, `QuizProgress`, `QuizQuestion`)
  - [x] `6.4` Submit quiz & verified result rendering (`submitQuizSchema`, `useSubmitQuizMutation`, `QuizResult`, query invalidations)
  - [x] `6.5` Verified badges & attempt history (`BadgesPage`, `VerifiedBadgeCard`, `useMyBadgesQuery`)
  - [x] `6.6` Mock interview setup & start (`InterviewPage`, `InterviewSetupForm`, `startInterviewFormSchema`, `toStartInterviewPayload`)
  - [x] `6.7` One-question-at-a-time mock interview session & evaluation (`InterviewSessionPage`, `InterviewQuestion`, `InterviewAnswerForm`, `InterviewFeedback`)
  - [x] `6.8` Mock interview history & full session detail view (`InterviewHistoryPage`, `InterviewHistoryList`, `InterviewDetailView`)
- **Verification completed:**
  - Contract check against backend `assessments.py`, `interviews.py`, `schemas/interview.py`, `interview_service.py`, and OpenAPI schemas.
  - `npx oxlint .` passed with 0 errors and 0 Phase 6 warnings.
  - `npm run build` (`vite build`) passed cleanly.
  - Node Zod validation & boundary assertions passed (`startQuizSchema`, `submitQuizSchema`, `startInterviewFormSchema`, `toStartInterviewPayload`, `submitAnswerFormSchema`, `submitAnswerPayloadSchema`).
  - Static safety grep confirmed zero `.from(`, `localStorage`, `sessionStorage`, or `dangerouslySetInnerHTML` usage across Phase 6 files.
  - FastAPI `TestClient` verified `GET /api/v1/assessments/topics` returns `200` (4 topics) and all 7 protected Phase 6 endpoints return `401` unauthenticated.
- **Known issues / remaining work:** Live authenticated quiz submission, badge issuance, and mock interview answer persistence verification against connected Supabase runtime.

---

## Phase 7 — Public Job Board and Student Applications

- **Status:** Implemented (live authenticated Supabase E2E QA pending in connected browser)
- **Verified Backend Contract Record (`app/api/v1/jobs.py`, `app/schemas/jobs.py`, `supabase/schema.sql`, OpenAPI):**
  - `GET /jobs` (public, no auth): query params `q` (`maxLength=100`), `job_type` (`full_time | part_time | internship | contract`), `remote_type` (`remote | hybrid | onsite`); returns active `jobs` ordered newest first (no pagination params).
  - `GET /jobs/{job_id}` (public, no auth): returns single `jobs` record (`404` if not found).
  - `POST /jobs/{job_id}/save` (`student`, `admin`): upserts `(student_id, job_id)` in `saved_jobs`.
  - `DELETE /jobs/{job_id}/save` (`student`, `admin`): deletes matching `saved_jobs` entry and returns `{ saved: false, job_id }`.
  - `POST /jobs/{job_id}/apply` (`student`, `admin`; `201`; `JobApplyRequest`, `extra="forbid"`): accepts `resume_text` (`30..100000` chars) and optional `cover_letter` (`null` or `<= 5000` chars). Rejects duplicate applications (`409 ALREADY_APPLIED`) and closed jobs (`400 JOB_CLOSED`). Computes initial `ai_score`, `ai_tier`, `matched_skills`, `missing_skills`, and inserts `status: "applied"`.
  - `GET /jobs/saved/me` (`student`, `admin`): returns `saved_jobs` rows with nested `jobs(*)` join.
  - `GET /jobs/applications/me` (`student`, `admin`): returns `job_applications` rows ordered newest first (`status` enum: `applied`, `under_review`, `shortlisted`, `interview`, `accepted`, `rejected`, without status transition history).
- **Subphases:**
  - [x] `7.1` Public job listing and API integration (`jobs.api.js`, `jobsKeys.js`, `useJobs.js`, `JobBoardPage`, `JobCard`)
  - [x] `7.2` Job search and supported filters (`JobSearchBar`, `JobFilters`, debounced `q`, `job_type`, `remote_type`, clear filters)
  - [x] `7.3` Job detail page (`JobDetailsPage`, `JobDetailsView`, loading/error/not-found/unauthenticated states)
  - [x] `7.4` Save and unsave jobs (`JobSaveButton`, `useSaveJobMutation`, `useUnsaveJobMutation`, cache invalidation)
  - [x] `7.5` Job application form and submission (`JobApplicationForm`, `jobApplyFormSchema`, `toJobApplyPayload`, 409/422/400 handling)
  - [x] `7.6` Saved jobs page (`SavedJobsPage`, `SavedJobsList`)
  - [x] `7.7` My applications page (`MyApplicationsPage`, `MyApplicationsList`)
  - [x] `7.8` Application status tracking (`JobApplicationStatus` mapped to exact backend enum values)
  - [x] `7.9` Routing, navigation and role access (`PublicLayout`, `App.jsx`, `AppShell.jsx`, `CareerPreparationOverview.jsx`, `DashboardPage.jsx`)
  - [x] `7.10` Integration testing and acceptance (Zod/helper suite, `oxlint`, `vite build`, static safety check, FastAPI `TestClient`)
- **Verification completed:**
  - Inspected `app/api/v1/jobs.py`, `app/schemas/jobs.py`, `supabase/schema.sql`, and runtime OpenAPI schemas.
  - `npx oxlint .` passed with 0 errors and 0 Phase 7 warnings.
  - `npm run build` (`vite build`) passed cleanly.
  - Node Zod & helper test assertions passed (`JOB_TYPES`, `REMOTE_TYPES`, `APPLICATION_STATUSES`, `jobFilterSchema`, `jobApplyFormSchema`, `jobApplyPayloadSchema`, `toJobApplyPayload`, formatters, `extractSavedJobRecord`).
  - Static safety grep confirmed zero `.from(`, `localStorage`, `sessionStorage`, or `dangerouslySetInnerHTML` usage across Phase 7 files.
  - FastAPI `TestClient` verified all 5 protected Phase 7 endpoints return `401` unauthenticated; mocked `get_admin_supabase` `TestClient` check confirmed `GET /api/v1/jobs` filtering and `GET /api/v1/jobs/{job_id}` 200/404 responses.
- **Known issues / remaining work:** Live authenticated browser E2E testing against Supabase (`jobs`, `saved_jobs`, `job_applications`) remains pending in a connected runtime.

---

## Phase 8 — Recruiter Workspace and ATS

- **Status:** Implemented (live authenticated Supabase E2E QA pending in connected browser)
- **Verified Backend Contract Record (`app/api/v1/jobs.py`, `app/api/v1/companies.py`, `app/api/v1/analytics.py`, `app/schemas/jobs.py`, `app/services/resume_service.py`, OpenAPI):**
  - Permitted roles across all protected Phase 8 recruiter/ATS/company-write endpoints: `recruiter`, `placement_officer`, `hr_demo`, `admin`.
  - `GET /analytics/recruiter-overview`: returns `{ total_jobs, active_jobs, total_applications, average_ai_score, status_funnel }` scoped to `recruiter_id == ctx.user_id`.
  - `GET /companies` (public): returns `companies` ordered newest first; `GET /companies/me` and `PUT /companies/me` (`CompanyUpsertRequest`, `extra="forbid"`) manage the caller's company profile.
  - `POST /jobs/ai-description` (`JobDescriptionDraftRequest`, `extra="forbid"`): returns editable draft `{ title, company_name, description }` without saving.
  - `POST /jobs` (`201`, `JobCreateRequest`, `extra="forbid"`): creates an `"active"` job owned by `ctx.user_id`; `PATCH /jobs/{job_id}` (`JobUpdateRequest`, `extra="forbid"`) updates `title`, `description`, `required_skills`, `location`, `status` (`active | paused | closed`) with ownership check (`admin` or `recruiter_id == ctx.user_id`). No `DELETE /jobs/{job_id}` or `GET /jobs/me` (paused/closed jobs list) exists.
  - `GET /jobs/{job_id}/applications`: returns job's `job_applications` sorted by `ai_score` desc (with `student_id`, `id`, `cover_letter`, `resume_text`, `status`, `ai_score`, `ai_tier`, `score_breakdown`, `matched_skills`, `missing_skills`, `rank`, `recruiter_notes`, `created_at`; no candidate name/email/phone joined).
  - `PATCH /jobs/applications/{application_id}/status` (`ApplicationStatusUpdateRequest`, `extra="forbid"`) & `PATCH /jobs/applications/bulk-status` (`BulkApplicationStatusRequest`, `extra="forbid"`, 1–50 IDs): update `status` and optional `recruiter_notes` and notify candidates.
  - `POST /jobs/{job_id}/rank-all`: runs backend TF-IDF batch ranking (`score_candidates_batch`) and persists `ai_score`, `ai_tier`, `score_breakdown`, `matched_skills`, `missing_skills`, and `rank`.
  - `POST /jobs/{job_id}/compare-candidates` (`CompareCandidatesRequest`, `extra="forbid"`, 2–5 IDs): returns side-by-side candidate comparison ordered by `ai_score`.
  - `GET /jobs/{job_id}/export`: returns `text/csv` `StreamingResponse` (`job_{job_id}_ranking.csv`).
- **Subphases:**
  - [x] `8.1` Recruiter dashboard and summary (`RecruiterDashboardPage`, `RecruiterOverviewCards` via `GET /analytics/recruiter-overview`)
  - [x] `8.2` Recruiter job management & AI drafting (`RecruiterJobsPage`, `RecruiterJobCreatePage`, `RecruiterJobEditPage`, `RecruiterJobForm`, `JobDescriptionDraftPanel`, plus `CompanyDirectoryPage` and `MyCompanyPage`)
  - [x] `8.3` Applicant listing and filtering (`RecruiterJobApplicantsPage`, `ApplicantPipelineTable`, status filter & rank/score/date sorting)
  - [x] `8.4` Applicant details and resume review (`RecruiterApplicantDetailPage`, safe `whitespace-pre-wrap` resume/cover-letter inspection)
  - [x] `8.5` Application status management (`ApplicantStatusForm` + `ConfirmDialog`-gated bulk status update)
  - [x] `8.6` ATS evaluation, ranking, comparison & CSV export (`rankAllCandidates`, `CandidateComparisonPanel`, `exportJobApplicationsCsv` Blob download)
  - [x] `8.7` Routing, navigation and role access (`App.jsx`, `AppShell.jsx`, `PublicLayout.jsx`, `DashboardPage.jsx` scoped to `recruiter`, `placement_officer`, `hr_demo`, `admin`)
  - [x] `8.8` Integration testing and acceptance (Zod/helper suite, `oxlint`, `vite build`, static safety scan, FastAPI `TestClient`)
- **Verification completed:**
  - Inspected `jobs.py`, `companies.py`, `analytics.py`, `schemas/jobs.py`, `resume_service.py`, and runtime OpenAPI schemas.
  - `npx oxlint .` passed with 0 errors and 0 Phase 8 warnings.
  - `npm run build` (`vite build`) passed cleanly.
  - Node Zod & helper assertions passed (`companyUpsertFormSchema`, `toCompanyUpsertPayload`, `getSafeExternalUrl`, `jobDescriptionDraftFormSchema`, `toJobDescriptionDraftPayload`, `jobCreateFormSchema`, `toJobCreatePayload`, `jobUpdateFormSchema`, `toJobUpdatePayload`, `applicationStatusFormSchema`, `toApplicationStatusPayload`, `bulkApplicationStatusPayloadSchema`, `compareCandidatesPayloadSchema`, `filterRecruiterJobs`, `filterAndSortApplicants`).
  - Static safety grep confirmed zero `.from(`, `localStorage`, `sessionStorage`, or `dangerouslySetInnerHTML` usage across Phase 8 files.
  - FastAPI `TestClient` verified all 12 protected Phase 8 endpoints return `401` unauthenticated; mocked `get_admin_supabase` confirmed `GET /api/v1/companies` returns `200`.
- **Known issues / remaining work:** Live authenticated browser E2E testing against Supabase (`companies`, `jobs`, `job_applications`, `notifications`) remains pending in a connected runtime.

---

## Phase 9 — Talent Directory, Scheduler and Messaging

- **Status:** Implemented (live authenticated Supabase E2E QA pending in connected browser)
- **Verified Backend Contract Record (`app/api/v1/companies.py`, `app/api/v1/scheduler.py`, `app/api/v1/messaging.py`, `app/api/v1/notifications.py`, `app/schemas/scheduler.py`, `app/algorithms/csp/scheduler.py`, OpenAPI):**
  - `GET /companies/talent-directory` (`get_current_profile`, any authenticated user): query `q` (`maxLength=100`); returns approved-verification summaries `[{ student_id, full_name, university_name, degree, batch_year, cgpa, verified_badges }]`. No candidate detail endpoint exists.
  - `POST /scheduler/solve` (`recruiter`, `placement_officer`, `hr_demo`, `admin`; `ScheduleSolveRequest`, `extra="forbid"`): executes backend CSP backtracking solver and returns `{ status: "solved" | "unsatisfiable", conflicts, scheduled_count, total_required, assignments, solve_ms, reason? }`.
  - `POST /scheduler/schedules` (`201`, same 4 roles; `ScheduleSaveRequest`, `extra="forbid"`) & `GET /scheduler/schedules`: saves and lists `created_by == ctx.user_id` schedules. No update/delete/calendar-sync endpoints exist.
  - `POST /messaging/conversations` (`201`, `StartConversationRequest`), `GET /messaging/conversations`, `GET /messaging/conversations/{conv_id}/messages`, `POST /messaging/conversations/{conv_id}/messages` (`201`, `SendMessageRequest`), `POST /messaging/conversations/{conv_id}/read`, `GET /messaging/unread-count`: participant-restricted (`student_id` or `recruiter_id`; `404` for non-participants on thread routes, `403` if non-participant starts conversation). Request-based refresh (no WebSockets).
  - `GET /notifications`, `PATCH /notifications/{notification_id}/read`, `POST /notifications/read-all`: authenticated inbox returning `{ items, unread_count }` with mark-one-read and mark-all-read.
- **Subphases:**
  - [x] `9.1` Backend contract inspection & access-control verification
  - [x] `9.2` Talent directory & candidate discovery (`TalentDirectoryPage`, `TalentCard`, `q` query search, badge filter, CGPA/batch/name sorting; no unverified detail endpoint fabricated)
  - [x] `9.3` CSP interview scheduler (`SchedulerPage`, `SchedulerBuilderForm`, `ScheduleSolveResult`, `SavedSchedulesList`)
  - [x] `9.4` Messaging & conversations (`MessagingPage`, `ConversationList`, `MessageThread`, `StartConversationButton` wired on `RecruiterApplicantDetailPage` and `MyApplicationsList`)
  - [x] `9.5` Notifications inbox & unread indicators (`NotificationsPage`, topbar unread badges for messages & notifications in `AppShell`)
  - [x] `9.6` Routing, navigation & role access (`App.jsx`, `AppShell.jsx`, `CareerPreparationOverview.jsx`, `DashboardPage.jsx`)
  - [x] `9.7` Integration testing & acceptance (Zod/helper suite, `oxlint`, `vite build`, static safety scan, FastAPI `TestClient`)
- **Verification completed:**
  - Inspected `companies.py`, `scheduler.py`, `messaging.py`, `notifications.py`, `schemas/scheduler.py`, `algorithms/csp/scheduler.py`, `schema.sql`, and runtime OpenAPI schemas.
  - `npx oxlint .` passed with 0 errors and 0 Phase 9 warnings.
  - `npm run build` (`vite build`) passed cleanly.
  - Node Zod & helper assertions passed (`talentSearchSchema`, `extractUniqueBadges`, `filterAndSortTalent`, `parseCommaList`, `scheduleSolveFormSchema`, `scheduleSolvePayloadSchema`, `toScheduleSolvePayload`, `scheduleSaveFormSchema`, `scheduleSavePayloadSchema`, `toScheduleSavePayload`, `startConversationSchema`, `sendMessageFormSchema`, `sendMessagePayloadSchema`, `toSendMessagePayload`, `getCounterpartRoleLabel`).
  - Static safety grep confirmed zero `.from(`, `localStorage`, `sessionStorage`, or `dangerouslySetInnerHTML` usage across Phase 9 files.
  - FastAPI `TestClient` verified all 13 protected Phase 9 endpoints return `401` unauthenticated, `POST /api/v1/scheduler/solve` returns `200` (`solved`) for `recruiter` and `403` for `student`.
- **Known issues / remaining work:** Live authenticated browser E2E testing against Supabase (`student_verifications`, `interview_schedules`, `conversations`, `messages`, `notifications`) remains pending in a connected runtime.

---

## Phase 10 — Admin and Officer Operations

- **Status:** Implemented (live authenticated Supabase E2E QA pending in connected browser)
- **Verified Backend Contract Record (`app/api/v1/admin.py`, `app/api/v1/models.py`, `app/schemas/admin.py`, `app/services/admin_service.py`, `app/repositories/prediction_repo.py`, `app/repositories/profile_repo.py`, `app/repositories/skill_repo.py`, `supabase/schema.sql`, OpenAPI):**
  - `GET /admin/summary` (`placement_officer`, `admin`): invokes `admin_prediction_summary(p_caller_role)` and returns `{ total_predictions, counts_by_type, placement_outcome_split, placement_averages, predictions_last_30_days }`.
  - `GET /admin/students` (`placement_officer` ONLY; `403` for `admin`): paginated `{ page, page_size }` (`1..50`) returning consented placement predictions (`profiles!inner(full_name, consent_share_with_officers)` where `consent_share_with_officers = true`).
  - `GET /admin/users` (`admin` ONLY; `403` for `placement_officer`): paginated `{ page, page_size }` (`1..50`) returning `[{ id, full_name, role, created_at }]`.
  - `PATCH /admin/users/{user_id}/role` (`admin` ONLY; `RoleUpdateRequest`, `extra="forbid"`): accepts `role` in `["student", "placement_officer", "hr_demo", "admin"]` (rejects self-role update with `422 VALIDATION_ERROR`; `"recruiter"` is not in `RoleUpdateRequest`).
  - `POST /admin/skills` (`SkillNodeCreate`), `PATCH /admin/skills/{skill_id}` (`SkillNodeUpdate`), `DELETE /admin/skills/{skill_id}` (`placement_officer`, `admin`): full skill node CRUD + audit logging.
  - `POST /admin/skill-edges` (`SkillEdgeCreate`, cycle check `422`) and `DELETE /admin/skill-edges/{edge_id}` (`placement_officer`, `admin`): no `GET` list endpoint exists for `skill_edges`.
  - `POST /admin/roles` (`CareerRoleCreate`), `PATCH /admin/roles/{role_id}` (`CareerRoleUpdate`), `DELETE /admin/roles/{role_id}` (`placement_officer`, `admin`): note `GET /career-path/roles` permits `student, admin` only (`403` for `placement_officer`).
  - `GET /models` (authenticated): returns active `model_registry` metadata displayed on `AdminOverviewPage`.
- **Subphases:**
  - [x] `10.1` Backend contract & permission audit
  - [x] `10.2` Administrative & officer summary dashboard (`AdminOverviewPage`, `AdminSummaryCards`, `GET /admin/summary`, `GET /models`)
  - [x] `10.3` Admin user & role management (`AdminUsersPage`, `UsersManagementTable`, `ConfirmDialog`, self-edit guard)
  - [x] `10.4` Placement officer workspace (`ConsentedStudentsPage`, `ConsentedStudentsList` strictly `placement_officer`-only, plus Phase 2/3/8/9 verification, what-if, talent, scheduler reuse)
  - [x] `10.5` Skill graph & career roles CRUD (`SkillGraphAdminPage`, `SkillNodesManager`, `SkillEdgesManager`, `CareerRolesManager`)
  - [x] `10.6` Routing, navigation & strict role guards (`App.jsx`, `AppShell.jsx`, `DashboardPage.jsx`)
  - [x] `10.7` Integration testing & acceptance (Zod/helper suite, `oxlint`, `vite build`, static safety scan, FastAPI `TestClient`)
- **Verification completed:**
  - Inspected `admin.py`, `schemas/admin.py`, `admin_service.py`, `prediction_repo.py`, `profile_repo.py`, `skill_repo.py`, `models.py`, `schema.sql`, and runtime OpenAPI schemas.
  - `npx oxlint .` passed with 0 errors and 0 Phase 10 warnings.
  - `npm run build` (`vite build`) passed cleanly.
  - Node Zod & helper assertions passed (`ASSIGNABLE_USER_ROLES`, `roleUpdateSchema`, `skillNodeCreateFormSchema`, `toSkillNodeCreatePayload`, `skillNodeUpdateFormSchema`, `toSkillNodeUpdatePayload`, `skillEdgeCreateSchema`, `careerRoleCreateFormSchema`, `toCareerRoleCreatePayload`, `careerRoleUpdateFormSchema`, `toCareerRoleUpdatePayload`, `flattenGroupedSkills`).
  - Static safety grep confirmed zero `.from(`, `localStorage`, `sessionStorage`, or `dangerouslySetInnerHTML` usage across `src/features/admin/`.
  - FastAPI `TestClient` verified all 12 `/admin/*` endpoints return `401` unauthenticated, `GET /admin/students` returns `403` for `admin`, `PATCH /admin/users/{self}/role` returns `422`, `GET /admin/users` and `PATCH /admin/users/{other}/role` return `403` for `placement_officer`, and `GET /admin/summary` returns `403` for `student`.
- **Known issues / remaining work:** Live authenticated browser E2E testing against Supabase (`profiles`, `predictions`, `skill_nodes`, `skill_edges`, `career_roles`, `audit_log`) remains pending in a connected runtime.

---

## Phase 11 — Quality Assurance and Release

- **Status:** Partially completed (static audit, automated test suite, security/routing audit, cross-phase FastAPI `TestClient` role/auth audit, `oxlint`, `vite build`, production config, and release docs completed; live authenticated Supabase E2E pending connected runtime)
- **Subphases:**
  - [x] `11.1` Complete application audit (236 source files scanned; 54 routes & all `AppShell` nav items verified; 4 genuine issues identified & documented)
  - [x] `11.2` Authentication and authorization testing (`TestClient` cross-phase audit: 25 unauthenticated routes -> `401`, 14 cross-role checks across all 5 roles -> `403`, plus `GuestOnly` / `LoginPage` safe `state.from` redirect fix)
  - [x] `11.3` Feature-by-feature integration testing (`tests/schemas-and-helpers.test.mjs` & `tests/api-and-utils.test.mjs` verified Phases 2–10 Zod schemas, payload mappers, error normalization, and response unwrapping)
  - [ ] `11.4` Live API and database integration testing (blocked in offline sandbox: outbound DNS/HTTP requests to Supabase raise `httpx.ConnectError`; requires connected Supabase runtime + live test accounts)
  - [x] `11.5` Automated testing and defect resolution (added `npm test` via `node --test`, resolved `AuthLayout.jsx` missing `/brand/logo.png` + unused import + `new Date()` purity warning, resolved `GuestOnly.jsx`/`LoginPage.jsx` post-login redirect ignoring `state.from`)
  - [x] `11.6` UI, responsive design and accessibility audit (code/layout review of grids, mobile cards/drawers, labels, `aria-*`, `ConfirmDialog` Escape/dialog semantics; interactive visual check across viewports pending live browser session)
  - [x] `11.7` Security and privacy audit (`tests/security-and-routing.test.mjs`: zero `.from(`, `localStorage`, `sessionStorage`, `dangerouslySetInnerHTML`, `console.log`, or hardcoded `127.0.0.1:8000` across all `src/` files)
  - [x] `11.8` Production configuration and build verification (added `.env.production.example` and `vercel.json` SPA rewrite fallback; verified `vite build` output in `dist/`)
  - [x] `11.9` Documentation and release preparation (updated `README.md` and `IMPLEMENTATION_TRACKER.md`)
- **Files created/modified in Phase 11:**
  - Created: `src/features/auth/utils/redirect.js`, `tests/api-and-utils.test.mjs`, `tests/schemas-and-helpers.test.mjs`, `tests/security-and-routing.test.mjs`, `.env.production.example`, `vercel.json`
  - Modified: `src/features/auth/pages/AuthLayout.jsx`, `src/features/auth/pages/LoginPage.jsx`, `src/app/guards/GuestOnly.jsx`, `package.json`, `README.md`, `docs/implementation/IMPLEMENTATION_TRACKER.md`
- **Tests executed:**
  - `npm test` (`node --test tests/*.test.mjs`): `14` passed, `0` failed, `0` skipped.
  - `npx oxlint .`: `0` errors, `1` pre-existing warning (`AuthProvider.jsx:198`) across `241` files.
  - `npm run build`: `vite build` succeeded (`2713` modules transformed).
  - Cross-phase FastAPI `TestClient`: `2` public (`200`), `25` unauthenticated (`401`), `14` role-restricted (`403`) checks passed.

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

### Phase 5 Endpoints

| Feature | Method | Endpoint | Request contract verified | Response verified | Integrated | Tested |
|---|---|---|---|---|---|---|
| Parse PDF resume | POST | `/resume/parse` | Yes (multipart `file`) | Yes | Yes | Static/OpenAPI + file validation + 401 TestClient (live auth pending) |
| Parse raw text | POST | `/resume/parse-text` | Yes (`ResumeTextParseRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| ATS resume score | POST | `/resume/ats-score` | Yes (`ATSScoreRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Improve resume bullet | POST | `/coach/improve-bullet` | Yes (`BulletImproveRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| AI career coach chat | POST | `/coach/chat` | Yes (`CoachChatRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| List assessment topics | GET | `/assessments/topics` | No (public) | Yes | Yes | Static/OpenAPI + 200 TestClient |
| Start skill assessment quiz | POST | `/assessments/start` | Yes (`StartQuizRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Submit skill assessment quiz | POST | `/assessments/submit` | Yes (`SubmitQuizRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| List my verified badges | GET | `/assessments/my-badges` | Yes | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Start mock interview session | POST | `/interviews/start` | Yes (`StartInterviewRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Submit mock interview answer | POST | `/interviews/{session_id}/answer` | Yes (`SubmitAnswerRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| List mock interview history | GET | `/interviews/history/me` | Yes | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Get mock interview detail | GET | `/interviews/{session_id}` | Yes | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |

### Phase 7 Endpoints

| Feature | Method | Endpoint | Request contract verified | Response verified | Integrated | Tested |
|---|---|---|---|---|---|---|
| List public jobs | GET | `/jobs` (`q`, `job_type`, `remote_type`) | Yes | Yes | Yes | Static/OpenAPI + Zod + mocked TestClient (live DB pending) |
| Get job details | GET | `/jobs/{job_id}` | Yes | Yes | Yes | Static/OpenAPI + mocked TestClient 200/404 (live DB pending) |
| Save job | POST | `/jobs/{job_id}/save` | Yes (auth `student`, `admin`) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Unsave job | DELETE | `/jobs/{job_id}/save` | Yes (auth `student`, `admin`) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Apply to job | POST | `/jobs/{job_id}/apply` | Yes (`JobApplyRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| List saved jobs | GET | `/jobs/saved/me` | Yes (auth `student`, `admin`) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| List my applications | GET | `/jobs/applications/me` | Yes (auth `student`, `admin`) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |

### Phase 8 Endpoints

| Feature | Method | Endpoint | Request contract verified | Response verified | Integrated | Tested |
|---|---|---|---|---|---|---|
| Recruiter analytics overview | GET | `/analytics/recruiter-overview` | Yes (auth recruiter/officer/hr/admin) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Public company directory | GET | `/companies` | Yes (public) | Yes | Yes | Static/OpenAPI + mocked TestClient 200 (live DB pending) |
| Get my company profile | GET | `/companies/me` | Yes (auth recruiter/officer/hr/admin) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Upsert my company profile | PUT | `/companies/me` | Yes (`CompanyUpsertRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Draft AI job description | POST | `/jobs/ai-description` | Yes (`JobDescriptionDraftRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Create job listing | POST | `/jobs` | Yes (`JobCreateRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Update job listing | PATCH | `/jobs/{job_id}` | Yes (`JobUpdateRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| List job applicants | GET | `/jobs/{job_id}/applications` | Yes (owner or admin) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Update application status | PATCH | `/jobs/applications/{application_id}/status` | Yes (`ApplicationStatusUpdateRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Bulk update application status | PATCH | `/jobs/applications/bulk-status` | Yes (`BulkApplicationStatusRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Rank all candidates | POST | `/jobs/{job_id}/rank-all` | Yes (owner or admin) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Compare selected candidates | POST | `/jobs/{job_id}/compare-candidates` | Yes (`CompareCandidatesRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Export applicants CSV | GET | `/jobs/{job_id}/export` | Yes (owner or admin) | Yes (`text/csv` Blob) | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |

### Phase 9 Endpoints

| Feature | Method | Endpoint | Request contract verified | Response verified | Integrated | Tested |
|---|---|---|---|---|---|---|
| Verified talent directory | GET | `/companies/talent-directory` (`q`) | Yes (authenticated) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Solve interview schedule | POST | `/scheduler/solve` | Yes (`ScheduleSolveRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401/200/403 TestClient |
| Save interview schedule | POST | `/scheduler/schedules` | Yes (`ScheduleSaveRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| List saved schedules | GET | `/scheduler/schedules` | Yes (recruiter/officer/hr/admin) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Start/get conversation | POST | `/messaging/conversations` | Yes (`StartConversationRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| List conversations | GET | `/messaging/conversations` | Yes (participant) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| List conversation messages | GET | `/messaging/conversations/{conv_id}/messages` | Yes (participant) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Send message | POST | `/messaging/conversations/{conv_id}/messages` | Yes (`SendMessageRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Mark conversation read | POST | `/messaging/conversations/{conv_id}/read` | Yes (participant) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Unread message count | GET | `/messaging/unread-count` | Yes (authenticated) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| List notifications | GET | `/notifications` | Yes (authenticated) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Mark notification read | PATCH | `/notifications/{notification_id}/read` | Yes (owner) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Mark all notifications read | POST | `/notifications/read-all` | Yes (authenticated) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |

### Phase 10 Endpoints

| Feature | Method | Endpoint | Request contract verified | Response verified | Integrated | Tested |
|---|---|---|---|---|---|---|
| Admin/officer prediction summary | GET | `/admin/summary` | Yes (`placement_officer`, `admin`) | Yes | Yes | Static/OpenAPI + 401/403 TestClient (live auth pending) |
| Consented student placements | GET | `/admin/students` (`page`, `page_size`) | Yes (`placement_officer` only) | Yes | Yes | Static/OpenAPI + 401/403 TestClient (live auth pending) |
| List platform users | GET | `/admin/users` (`page`, `page_size`) | Yes (`admin` only) | Yes | Yes | Static/OpenAPI + 401/403 TestClient (live auth pending) |
| Update user role | PATCH | `/admin/users/{user_id}/role` | Yes (`RoleUpdateRequest`) | Yes | Yes | Static/OpenAPI + Zod + 401/403/422 TestClient |
| Create skill node | POST | `/admin/skills` | Yes (`SkillNodeCreate`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Update skill node | PATCH | `/admin/skills/{skill_id}` | Yes (`SkillNodeUpdate`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Delete skill node | DELETE | `/admin/skills/{skill_id}` | Yes (`placement_officer`, `admin`) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Create skill edge | POST | `/admin/skill-edges` | Yes (`SkillEdgeCreate`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Delete skill edge | DELETE | `/admin/skill-edges/{edge_id}` | Yes (`placement_officer`, `admin`) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| Create career role | POST | `/admin/roles` | Yes (`CareerRoleCreate`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Update career role | PATCH | `/admin/roles/{role_id}` | Yes (`CareerRoleUpdate`) | Yes | Yes | Static/OpenAPI + Zod + 401 TestClient (live auth pending) |
| Delete career role | DELETE | `/admin/roles/{role_id}` | Yes (`placement_officer`, `admin`) | Yes | Yes | Static/OpenAPI + 401 TestClient (live auth pending) |
| List active ML models | GET | `/models` | Yes (authenticated) | Yes | Yes | Static/OpenAPI + 401 TestClient (integrated on summary) |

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
- **Phase 5 Resume parsing & ATS transfer:** `parseResumePdf` sends `FormData` with field `file` without setting a manual boundary. PDF vs text responses are normalized in `ResumeStudioPage` (`{ parsed, extractedText }`). Transferring extracted text to `/app/resume/ats-score` passes `location.state.resumeText` only on explicit user click and never auto-submits or persists to `localStorage`.
- **Phase 5 Bullet improver & Coach chat:** `BulletImproveRequest` requires both `bullet` (10..500) and `target_role` (2..120). `CoachChatRequest` (`message`, optional `job_id`) stores history in `coach_messages` on the backend, but no read/history endpoint exists; therefore `CoachChatPage` holds turns in React session state only and never fabricates persistence.
- **Phase 5 Privacy:** No resume text, PDF content, or coach messages are logged, placed in URLs, cached in `localStorage`/`sessionStorage`, or rendered with `dangerouslySetInnerHTML`.
- **Phase 6 Assessments statelessness & refresh handling:** `POST /assessments/start` is stateless (returns `{ topic, questions }` without creating a DB session). `/app/student/assessments/:sessionId` uses the URL-encoded topic slug, receives `{ topic, questions }` via router state, and on direct reload without router state offers a clean "Start Assessment" fallback instead of caching answers or questions in `localStorage`.
- **Phase 6 Mock interview lifecycle & keyword hygiene:** `InterviewQuestion` omits backend-supplied `expected_keywords` during active answering so hints are not leaked prematurely; `InterviewSessionPage` pauses on returned `InterviewFeedback` before advancing to the next unanswered question and delegates completed or refreshed finished sessions to `InterviewDetailView`.
- **Phase 7 Public browsing vs. authenticated app routes:** `/jobs` and `/jobs/:jobId` render inside `PublicLayout` for unauthenticated visitors, while `/app/jobs` and `/app/jobs/:jobId` render inside `AppShell` for authenticated users (`student`, `admin`, and other roles viewing listings). Unauthenticated save/apply actions prompt sign-in and navigate to `/login` with `state: { from: location }` without calling protected endpoints.
- **Phase 7 Text-only `JobApplyRequest` & application status tracking:** `JobApplicationForm` strictly validates `resume_text` (`30..100000` chars) and optional `cover_letter` (`<= 5000` chars or `null`) matching `JobApplyRequest` (`extra="forbid"`) without sending multipart files or extra keys. Because `GET /jobs/applications/me` returns only `job_id`, `status`, `created_at`, and initial matching fields without joining `jobs` or returning status transition timestamps, `MyApplicationsList` enriches job titles/companies when available from active `/jobs` cache and `JobApplicationStatus` renders current stage progress without inventing history dates.
- **Phase 8 Recruiter role & ownership boundaries:** Frontend `RequireRole` and sidebar navigation align with backend `require_roles("recruiter", "placement_officer", "hr_demo", "admin")`. `filterRecruiterJobs` narrows `GET /jobs` by `job.recruiter_id === user.id` for non-admin users while keeping backend ownership checks (`403`) authoritative.
- **Phase 8 AI job draft & bulk action safety:** `JobDescriptionDraftPanel` renders generated drafts separately and copies into the form only on explicit click (`Use Draft in Description`). Bulk status updates enforce 1–50 selections and require `ConfirmDialog` confirmation before submitting `PATCH /jobs/applications/bulk-status`.
- **Phase 8 Applicant pipeline routing without global or single-application endpoints:** Because the backend exposes `GET /jobs/{job_id}/applications` (per job) and has no global `/jobs/applications` or single `GET /jobs/applications/{application_id}` endpoint, applicant review uses `/app/recruiter/jobs/:jobId/applicants` and `/app/recruiter/jobs/:jobId/applicants/:applicationId`, ensuring refresh safety and displaying only `student_id`, `id`, ATS scores, skills, cover letter, and resume text without inventing candidate names or emails.
- **Phase 9 Talent directory privacy boundary:** `GET /companies/talent-directory` is open to all authenticated users and returns only approved university verification summaries (`student_id`, `full_name`, `university_name`, `degree`, `batch_year`, `cgpa`, `verified_badges`). No candidate profile drill-down page was fabricated because no candidate-detail endpoint exists.
- **Phase 9 CSP Scheduler isolation:** All schedule solving executes via `POST /scheduler/solve` on the backend; saved schedules require explicit review and save (`POST /scheduler/schedules`), and `/app/scheduler` is restricted to `["recruiter", "placement_officer", "hr_demo", "admin"]`.
- **Phase 9 Request-based messaging & notifications:** Messaging and notifications use TanStack Query fetches + explicit refresh/mutation invalidation (no WebSockets or polling timers fabricated), keeping message bodies out of URLs and browser storage, and launching threads from `application_id` via `StartConversationButton`.
- **Phase 10 Exact split between `admin` and `placement_officer` endpoints:** Verified from `app/api/v1/admin.py` that `GET /admin/students` permits `placement_officer` only, `GET /admin/users` and `PATCH /admin/users/{user_id}/role` permit `admin` only, while `GET /admin/summary` and `/admin/skills`, `/admin/skill-edges`, `/admin/roles` CRUD permit both `placement_officer` and `admin`. Frontend `RequireRole` guards and `AppShell.jsx` links match these exact permissions.
- **Phase 10 Unsupported read endpoints & schema constraints:** Because no `GET /admin/audit-log` or `GET /admin/skill-edges` endpoint exists, no fake audit-log page is created and `SkillEdgesManager` manages session-created edges plus UUID deletion. Similarly, `RoleUpdateRequest` accepts `["student", "placement_officer", "hr_demo", "admin"]` (excluding `"recruiter"`), enforced in `roleUpdateSchema`, and `CareerRolesManager` gates `GET /career-path/roles` to `role === "admin"` because that endpoint restricts access to `student, admin`.

---

## Known Issues

- **Reference document filename note:** `TalentIQ_Backend_Technical_Reference_for_Claude.md` was not present in `TALENTIQ_Frontend/Main references/`; `TalentIQ_Frontend_Implementation_Specification.md` (and `.docx`) and the actual FastAPI backend source in `TALENTIQ_Backend-huzaifa-backend-improvements/` were inspected directly to verify all Phase 2 contracts.
- **Verification queue student identity fields:** `GET /university/verifications` returns rows from `student_verifications` (`id`, `student_id`, `university_name`, `degree`, `student_id_number`, `batch_year`, `cgpa`, `status`, `remarks`, `reviewed_by`, `created_at`) without joining `profiles` for student name or email. The UI displays only backend-returned fields (`student_id_number`, `student_id`, etc.) without fabricating names.
- **Backend JWT `ES256` / JWKS resolution fix (user-requested):** `app/core/security.py` previously checked `if settings.SUPABASE_JWT_SECRET:` before `SUPABASE_JWKS_URL`, forcing `HS256` even when Supabase issued `ES256` tokens (causing 401 on `/auth/me` and `/me` after login). Updated `decode_supabase_jwt` (upon explicit user request) to dispatch by JWT header `alg` (`HS256` vs `RS256`/`ES256` via JWKS) and handle `PyJWKClientError`.
- **Backend `maybe_single()` `NoneType` & CORS middleware order fix (user-requested):** `postgrest 2.28.3` returns `None` instead of `SingleAPIResponse(data=None)` when `.maybe_single().execute()` finds zero rows, causing `AttributeError: 'NoneType' object has no attribute 'data'` (500) on empty `GET /me/student-profile`, `GET /university/verify-request/me`, and other single-row lookups. Added `maybe_data()` in `app/repositories/supabase_client.py` across all `.maybe_single()` call sites, and moved `CORSMiddleware` registration after `@app.middleware("http")` in `app/main.py`.
- **Backend `placement_what_if` save-history behavior (documented limitation):** In `app/api/v1/analytics.py`, `POST /analytics/placement-what-if` delegates to `ml_service.predict("placement", ...)` twice using `ctx.profile.get("consent_save_history")`. No backend modifications were made; the frontend never mutates `student_profiles` or `profileKeys.student()`.
- **Coach chat history read endpoint:** Backend inserts turns into `coach_messages` inside `POST /coach/chat`, but exposes no endpoint to fetch prior coach conversations. `CoachChatPage` explicitly labels conversations as session-only.
- **Backend `difficulty` parameter in `POST /interviews/start`:** `StartInterviewRequest` validates `difficulty` (`easy | medium | hard | mixed`), so the frontend form exposes and submits it faithfully, though backend `interview_service.start_session` currently does not filter `QUESTION_BANK` by `difficulty`. Documented as observed backend behavior with no backend modification.
- **Assessment quiz resume & explanations:** `POST /assessments/start` returns no server session ID and `POST /assessments/submit` returns aggregate score/pass status without per-question explanations; the UI handles refresh cleanly via topic restart and renders only backend-returned result fields.
- **Backend job listing, deletion, and edit-field limits:** `GET /jobs` filters `status == "active"`, so paused/closed recruiter jobs are not listed on `RecruiterJobsPage` (direct job ID URLs still work via `GET /jobs/{job_id}`). No `DELETE /jobs/{job_id}` endpoint exists, and `JobUpdateRequest` does not accept `company_name`, `job_type`, `remote_type`, `min_salary`, or `max_salary` (shown read-only in edit mode).
- **Applicant identity fields & single-application endpoint:** `GET /jobs/{job_id}/applications` returns `student_id` and `id` without joining `profiles` for candidate name or email, and no global `/jobs/applications` or single `GET /jobs/applications/{application_id}` endpoint exists; UI renders `student_id`/`id` faithfully without fabrication.
- **Backend `RoleUpdateRequest` omits `"recruiter"` & no user create/delete endpoints:** `RoleUpdateRequest.role` permits `student`, `placement_officer`, `hr_demo`, `admin`; `"recruiter"` cannot be assigned via `PATCH /admin/users/{user_id}/role`, and no admin user creation, deletion, or email search endpoint exists.
- **No `GET` endpoint for `skill_edges` or `audit_log`, and `GET /career-path/roles` excludes `placement_officer`:** `SkillEdgesManager` supports edge creation and UUID/session deletion without fabricating a full edge list, `CareerRolesManager` gates active role listing to `admin` while still allowing `placement_officer` to create/manage session roles, and no audit-log browser screen is invented.
- **Live Supabase end-to-end verification pending:** Phase 2 through Phase 11 live authenticated browser E2E checks against connected Supabase DB & test accounts (`student`, `recruiter`, `placement_officer`, `hr_demo`, `admin`) remain pending in an online connected runtime; static build, `npm test` (14/14), `oxlint`, Zod schema/boundary assertions, OpenAPI verification, and FastAPI `TestClient` auth/role checks passed.
