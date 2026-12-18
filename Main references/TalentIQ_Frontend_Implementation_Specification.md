# TalentIQ — Frontend Implementation Specification

**Frontend:** React + Tailwind CSS  
**Architecture:** Feature-based modular architecture  
**Backend:** Existing FastAPI API, version 1.0.0 (`/api/v1`)  
**Database/Auth:** Supabase Auth + PostgreSQL (accessed through the backend for application workflows)  
**Document purpose:** Implementation-ready reference for building the complete TalentIQ frontend against the supplied backend source.

---

## 1. Implementation mandate

Build a responsive, production-oriented TalentIQ web application for five backend roles: `student`, `recruiter`, `placement_officer`, `hr_demo`, and `admin`. The frontend must consume the existing API; it must not redesign backend behavior, invent endpoints, write directly to backend-owned tables, or duplicate backend algorithms.

The supplied archive was statically inspected. It contains **91 registered route handlers** under `/api/v1`. The endpoint catalogue in Section 11 maps all 91 routes to frontend features. The technical reference and actual Python route files are the source of truth for endpoint names and request models. The separately supplied `schema.sql` is the database reference for entities and constraints. The archive's bundled SQL must not replace the separately supplied corrected schema.

### Non-negotiable constraints

1. React with JavaScript (unless the project owner explicitly chooses TypeScript later) and Tailwind CSS.
2. Use feature-based architecture; do not create one giant `App.jsx`, `api.js`, or components folder containing every feature.
3. Use the existing backend endpoints exactly. Do not guess payload fields, enums, response fields, or routes.
4. Use Supabase Auth for identity/session handling as already expected by the backend. All application data workflows go through FastAPI.
5. Never put `SUPABASE_SERVICE_ROLE_KEY`, JWT signing secrets, or backend-only secrets in Vite environment variables or browser code.
6. Do not call Supabase tables directly from UI components. No direct browser CRUD for profiles, jobs, predictions, skills, messaging, assessments, verification, notifications, or admin data.
7. Use backend-returned IDs, enum values, model schemas, status values, and result data. Do not manufacture IDs or hard-code model input schemas when schema endpoints exist.
8. Frontend route guards are for navigation and usability only. The backend remains the authorization authority.
9. Preserve CSV downloads as files/Blobs; do not run them through JSON response unwrapping.
10. When a response contract is not explicitly specified, inspect the corresponding route implementation or `/docs` before finalizing the UI. Do not infer response properties from table names alone.

---

## 2. Product scope and role model

TalentIQ combines student career preparation, ML-based placement estimation, skills and career-path planning, resume analysis, assessments, mock interviews, job applications, recruiter ATS operations, interview scheduling, messaging, university verification, and platform administration.

### Role-based experience

| Role | Main workspace | Navigation and capabilities (only where route guards allow) |
|---|---|---|
| `student` | Student dashboard | Overview/readiness, profile and academic profile, skills, placement prediction, career path, resume tools, skill assessments/badges, mock interviews/history, job board/saved jobs/applications, coach, messages, notifications, prediction history, university verification. |
| `recruiter` | Recruiter workspace | Recruiter overview, company profile, jobs management, job description generation, applicant pipeline, candidate ranking/comparison, CSV export, interview scheduler, talent directory, messages, notifications. |
| `placement_officer` | Placement operations | Admin/officer summary, consented student directory, verification review, skill and career graph management, placement predictions/what-if, recruiter/ATS functions and scheduler where explicitly permitted, notifications/messages. |
| `hr_demo` | HR demo workspace | Recruiter-style job/ATS operations, recruiter analytics, scheduler and messaging where explicitly allowed. |
| `admin` | Administration | User list and role management, admin summary, skill/career reference-data management, verification review, and other features only where the specific endpoint permits admin. |

Do not assume the role summary grants access to every route in a feature. Use the exact role matrix in the endpoint catalogue and handle backend `403` responses.

### Navigation rules

- Public routes: landing/marketing page, login, registration, forgot password, public jobs, public job detail, public company list, public assessment topics, and public attrition demonstration (subject to the backend's access check; see Section 11).
- Authenticated shell: dashboard, feature pages, profile/settings, messages, notifications.
- Student shell: prioritize career readiness and career preparation tasks.
- Recruiter/HR shell: prioritize jobs, pipeline, talent, scheduler and analytics.
- Officer shell: prioritize student visibility/verification and placement operations.
- Admin shell: prioritize users, roles, skills graph and system summary.
- Hide unavailable navigation items, but still handle direct URL access and backend authorization errors.

---

## 3. UX and visual system

Use a restrained, professional SaaS visual language suitable for a university-to-employment platform. Avoid generic AI visual clichés, excessive gradients, glassmorphism, noisy backgrounds, and oversized decorative charts.

### Layout

- Desktop: persistent left sidebar (collapsible), top header, content area with a readable max width.
- Tablet: collapsible sidebar/drawer; preserve data tables with horizontal scrolling or responsive row cards.
- Mobile: compact header, drawer navigation, single-column forms/cards, sticky primary actions where useful.
- Use a consistent page header: title, short purpose statement, breadcrumb where needed, and contextual primary action.
- Keep dense recruiter/admin data pages table-oriented; use cards for summaries and mobile layouts.

### Design tokens

Create Tailwind theme tokens for:
- Neutral background/surface/border/text hierarchy.
- One primary brand color and a limited semantic palette for success, warning, danger, and info.
- Consistent radius, spacing, shadow, typography scale, and focus rings.
- Accessible contrast in both light and dark modes if dark mode is implemented. Do not let dark mode delay core functionality.

### Shared component inventory

| Component | Responsibility and behavior |
|---|---|
| `AppShell` | Authenticated application frame; renders sidebar, header, content outlet and responsive navigation. |
| `PublicLayout` | Public pages without authenticated navigation. |
| `Sidebar` / `MobileNavDrawer` | Role-aware navigation. Visibility is derived from the authenticated profile role. |
| `Topbar` | Page context, user menu, notification entry and messaging unread indicator. |
| `PageHeader` | Consistent title, description, breadcrumbs and actions. |
| `StatCard` | Compact KPI with label, value, trend only if API supplies a valid comparison. |
| `DataTable` | Sorting/filtering/pagination UI; server pagination only where endpoint supports it. |
| `FilterBar` | Search, status, type, date and other supported query filters. |
| `SearchInput` | Debounced text input; do not send unsupported query params. |
| `StatusBadge` | Maps known backend status values to semantic styles without changing the stored value. |
| `ScoreMeter` | Displays API-provided score/probability; label it accurately and avoid implying certainty. |
| `ProgressBar` | Displays backend-provided completion/readiness values. |
| `FormField` | Label, helper, validation, disabled and error states. |
| `Modal` / `ConfirmDialog` | Destructive confirmation and focused forms. |
| `ToastProvider` | Non-blocking success/error feedback; do not hide actionable validation errors in a toast only. |
| `EmptyState` | Explains why no data is shown and gives a valid next action. |
| `Skeleton` | Page-appropriate loading placeholder. |
| `ErrorState` | Retry action for recoverable failures; access-denied and not-found variants. |
| `Pagination` | Uses `page`, `page_size`, `total` only on endpoints that support pagination. |
| `FileDropzone` | PDF-only resume upload with file type/size checks based on actual backend/runtime limits. |
| `ChatComposer` | Message input with sending state, disabled state and keyboard support. |
| `NotificationMenu` | Unread count, list, mark-one-read and mark-all-read actions. |
| `RoleGate` | UX-level route/navigation guard; never substitutes for server authorization. |

### Accessibility and interaction

- Every input must have an associated label and visible validation message.
- Keyboard focus must remain visible; dialogs must trap focus and close predictably.
- Do not communicate status through color alone.
- Provide loading, empty, error, success, disabled, and retry states for every data-driven page.
- Confirm destructive actions (delete prediction, delete skill/edge/role).
- Prevent duplicate submissions while a mutation is pending.
- Preserve user-entered form values after validation errors when safe.

---

## 4. Frontend technology and project structure

### Recommended stack

- React + Vite.
- Tailwind CSS.
- React Router for route composition and nested layouts.
- TanStack Query for server state, caching, invalidation and mutation lifecycle.
- Axios (or a single Fetch wrapper) for HTTP; use one consistent client.
- React Hook Form + Zod for client-side form ergonomics. Client validation must mirror—not replace—Pydantic validation.
- Supabase JS Auth client for login/session/token lifecycle only.
- Recharts or a similarly small chart library only where meaningful numerical data is returned.
- Lucide React for consistent icons.
- date-fns for date display if needed.

Do not install overlapping libraries that solve the same problem. Keep dependency count reasonable.

### Required feature-based structure

```text
src/
  app/
    App.jsx
    router.jsx
    providers/
      QueryProvider.jsx
      AuthProvider.jsx
      ToastProvider.jsx
    guards/
      RequireAuth.jsx
      RequireRole.jsx
    layouts/
      PublicLayout.jsx
      AppShell.jsx
      Sidebar.jsx
      Topbar.jsx
  components/
    ui/
      Button.jsx
      Input.jsx
      Select.jsx
      Textarea.jsx
      Card.jsx
      Modal.jsx
      Badge.jsx
      Skeleton.jsx
      EmptyState.jsx
      ErrorState.jsx
      DataTable.jsx
      Pagination.jsx
      FormField.jsx
    shared/
      PageHeader.jsx
      StatCard.jsx
      ScoreMeter.jsx
      StatusBadge.jsx
      ConfirmDialog.jsx
  lib/
    api/
      client.js
      errors.js
      response.js
      download.js
    supabase/
      client.js
    query/
      queryClient.js
    utils/
      formatters.js
      constants.js
  features/
    auth/
      api/auth.api.js
      hooks/
      pages/
      components/
      schemas/
    dashboard/
    profile/
    skills/
    placement/
    attrition/
    predictions/
    career-path/
    resume/
    coach/
    assessments/
    interviews/
    jobs/
    companies/
    talent-directory/
    ats/
    scheduler/
    messaging/
    notifications/
    verification/
    analytics/
    admin/
  styles/
    index.css
  main.jsx
```

Each feature should own its API functions, query keys, hooks, schemas, components, pages and feature-specific types/constants. Avoid circular imports between features. Shared UI components must not know endpoint paths.

### Feature module pattern

For each feature, follow this pattern where applicable:

```text
features/<feature>/
  api/
    <feature>.api.js
  hooks/
    use<Feature>Query.js
    use<Feature>Mutation.js
  components/
    FeatureToolbar.jsx
    FeatureForm.jsx
    FeatureCard.jsx
    FeatureTable.jsx
  pages/
    FeaturePage.jsx
    FeatureDetailPage.jsx
  schemas/
    feature.schema.js
  constants/
    feature.constants.js
  index.js
```

Do not create empty folders/files just to match the template. Create only what the feature needs.

---

## 5. Authentication, session and API integration

### Supabase Auth and backend contract

The backend expects a Supabase access token in `Authorization: Bearer <token>` for protected endpoints. Role and account status are loaded by the backend from `profiles`; do not trust a role stored in local storage or submitted by the browser.

Implement:
1. Supabase client configured only with the public project URL and anon/publishable key.
2. `AuthProvider` subscribes to Supabase auth state changes and exposes session, access token, user, profile, role, loading and sign-out.
3. After a session is available, call `GET /api/v1/auth/me` and/or `GET /api/v1/me` to obtain backend-confirmed profile context. Inspect the response and use its actual shape.
4. Registration/login/refresh/forgot-password/change-password/logout must follow the actual route implementations and request models. Do not assume the backend login response is identical to Supabase JS response without inspecting it.
5. Attach current access token to protected API requests. On 401, allow one controlled session refresh/re-authentication attempt; avoid infinite retry loops.
6. A suspended account may receive `403`; show an account access message and do not treat it as an ordinary network error.
7. On logout, call the backend logout endpoint where appropriate and clear the Supabase session using the implemented auth flow.

### API client

- Base URL: `VITE_API_BASE_URL` ending in `/api/v1` (local default `http://127.0.0.1:8000/api/v1`).
- One Axios instance (or one fetch wrapper).
- Request interceptor obtains the current Supabase access token and adds Bearer header when present.
- JSON request/response handling centralized.
- Unwrap `{ success, data, meta }` centrally only for JSON endpoints that use the shared envelope.
- Keep access to pagination `meta`.
- CSV routes use `responseType: "blob"` and a download helper.
- Resume PDF upload uses `FormData`; do not manually set a multipart boundary.
- Normalize errors into `{ status, code, message, details }`.
- Distinguish `401`, `403`, `404`, `409`, `422`, `429`, `503`, and `500`.
- Never expose server stack traces or secret configuration in UI.

Example API client contract (adapt to the actual Supabase client and backend responses):

```js
// client.js
import axios from "axios";
import { supabase } from "../supabase/client";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30000,
});

api.interceptors.request.use(async (config) => {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

The example is an integration pattern, not a complete response interceptor. Implement response normalization without destroying Blob responses.

### Query and mutation policy

- Use stable query keys per feature.
- Invalidate only affected queries after successful mutations.
- Avoid duplicate fetches from both `useEffect` and TanStack Query.
- Keep transient UI state (open modal, selected tab, form draft) local; keep backend data in query cache.
- Use server pagination only where endpoint parameters exist.
- Debounce search inputs and cancel stale requests where supported.
- Do not optimistically update sensitive workflow states unless rollback is implemented.

---

## 6. Application shell and route map

Suggested route structure (frontend paths are proposed UI routes, not backend API routes):

```text
/                         Public landing
/login                    Login
/register                 Registration
/forgot-password          Forgot password
/jobs                     Public job board
/jobs/:jobId              Public job detail
/companies                Public company directory
/assessments/topics       Public assessment topics
/attrition-demo           Attrition demo (access depends on backend)
/app                      Role-aware dashboard redirect
/app/student/*            Student pages
/app/recruiter/*          Recruiter pages
/app/officer/*            Placement officer pages
/app/hr/*                 HR demo pages
/app/admin/*              Admin pages
/app/messages             Shared authenticated messaging
/app/notifications        Shared authenticated notifications
/app/profile              Shared profile
/app/settings/security    Password change
```

Suggested role-specific pages:

| Frontend page | Roles | Main UI |
|---|---|---|
| Student overview | student | Readiness KPI, profile completion inputs, recommended next actions, latest predictions/applications/interviews. Use only actual returned fields. |
| Student profile | all authenticated | Personal profile form and account information. |
| Academic profile | student | CGPA, internships, projects, certifications, aptitude, soft skills, activities, training, SSC/HSC marks. |
| Skills | student | Skill picker grouped by category, proficiency selector (1–3), selected-skill list. |
| Placement predictor | student, placement_officer, admin | Schema-driven form, validation, result probability/label, factors and warnings. |
| Career path | student, admin | Target-role selector, algorithm selector, path steps and estimated effort/cost returned by API. |
| Resume studio | authenticated | PDF upload, parsed data review, raw-text parsing, ATS score against a job, AI bullet rewrite. |
| Skill assessments | student, admin | Topic list, quiz start, question flow, result summary, verified badges. |
| Mock interviews | student, admin | Target-role setup, interview session, one-question-at-a-time answer flow, score/feedback and history. |
| Job board | public/student | Search/filter cards, detail, save/unsave, apply and application history. |
| Recruiter dashboard | recruiter, placement_officer, hr_demo, admin | Recruiter overview, jobs, applicant pipeline, rankings, comparisons, export. |
| Company profile | recruiter, placement_officer, hr_demo, admin | Company name, industry, website, headquarters, size, description. |
| Talent directory | authenticated | Search verified students; display academic summary and verified badges returned by endpoint. |
| Scheduler | recruiter, placement_officer, hr_demo, admin | Candidate/interviewer/room/slot inputs, solve result, saved schedules. |
| Messaging | authenticated | Conversation list, message thread, send/read state, unread count. |
| Notifications | authenticated | Notification list, unread count, mark one/all read. |
| Prediction history | authenticated | Filter by type/date, paginated table, detail, delete, CSV export. |
| Verification request | student, admin | Submission form and current verification status. |
| Verification review | placement_officer, admin | Status filter, request detail, approve/reject, remarks. |
| Officer dashboard | placement_officer, admin | Summary metrics and consented student list. |
| Admin users | admin | User table, pagination, role update. |
| Skill/career graph admin | placement_officer, admin | Skill CRUD, edge CRUD, career-role CRUD. |
| Analytics/what-if | student/officer/admin where permitted | Readiness view and baseline-vs-simulated metrics. |

---

## 7. Page and component specifications

### 7.1 Authentication

**Pages:** Login, Register, Forgot Password, Change Password.

**Login UI:** email and password fields, show/hide password, submit/loading state, validation, error summary. After success, resolve the backend-confirmed profile and route to role dashboard.

**Registration UI:** fields must match `RegisterRequest` exactly. Do not invent role selection unless the route/schema supports it; default role behavior is backend-controlled. Show success, verification/next-step messaging only if returned by API.

**Forgot password:** email field; display non-enumerating success copy if the API intentionally does so. Change password is an authenticated settings page.

**Components:** `AuthCard`, `PasswordField`, `AuthFormError`, `AuthSubmitButton`.

**Endpoints:** register, login, refresh, logout, auth-me, forgot-password, change-password (full paths in Section 11).

### 7.2 Dashboard and profile

The dashboard is role-aware, not a single identical page for all roles. Do not hard-code demo KPI values. Fetch from existing readiness/recruiter/admin summary endpoints where role access permits. If a KPI has no endpoint or no returned field, omit it or label it as unavailable rather than inventing a value.

**Profile page:** editable personal profile via `GET/PATCH /me`; academic profile via `GET/PUT /me/student-profile`; skills via `GET/PUT /me/skills`. Keep personal profile and student academic profile as separate forms because they map to separate resources.

**Academic profile form:** use exact field constraints from `StudentProfileUpsert` and the supplied SQL schema. Database fields include CGPA (0–10), internships (0–10), projects (0–20), certifications (0–20), aptitude score (0–100), soft skills rating (0–5), extracurricular activities and placement training (`Yes`/`No`), SSC and HSC marks (0–100). Do not silently convert the CGPA scale to 4.0.

**Consent controls:** `consent_save_history` and `consent_share_with_officers` are profile fields. Explain the implications and save through profile update only if the backend request schema supports those fields.

### 7.3 Skills and career graph

**Student skills:** fetch grouped skill catalogue, fetch current user skills, allow selection and proficiency level 1–3, submit complete replacement payload using `PUT /me/skills`. Explain that this is a replace operation, not an append operation.

**Career path page:** fetch roles, select `role_slug`, select supported algorithm (`ucs`, `bfs`, `astar`, `greedy`), submit search; allow compare endpoint for the supported algorithms. Render path, ordered steps, cost/effort and any returned metadata from API. Do not reimplement BFS/UCS/A*/Greedy in React.

**Officer/admin graph manager:** separate tabs for skills, skill edges and career roles. Use create/edit/delete forms. Edge form selects source and target skills. Confirm deletion. The exact role/skill schemas are in the technical reference and route source.

### 7.4 Placement and attrition prediction

**Placement page:** call `GET /placement/schema` before rendering the form. Generate fields from returned schema metadata where possible, while enforcing the exact `PlacementPredictRequest`. Submit to `POST /placement/predict`. Result UI should include predicted label, probability, top factors, warnings, model version where returned. Include a persistent disclaimer: statistical estimate based on historical data, not a guarantee of employment.

**Attrition page/demo:** call `GET /attrition/schema` before building fields and submit exact `AttritionPredictRequest` to `POST /attrition/predict`. Do not assume this is a public anonymous endpoint: inspect `_check_attrition_access` in the route source and follow its access requirements. Show the mandatory disclaimer that the model is demonstration-only and must not be used for employment decisions. Never frame the result as a decision recommendation about an employee.

**Prediction history:** filter by `type`, `from`, `to`, `page`, `page_size`; show pagination metadata. Detail view by ID; delete with confirmation; export CSV as Blob. Do not expose another user's record based on client-side ID manipulation.

### 7.5 Resume studio and AI career coach

**Resume upload:** PDF dropzone; send multipart field named `file` to `/resume/parse`. Show parsed output and extracted text separately; allow user review before copying content elsewhere. Provide raw-text path through `/resume/parse-text`.

**ATS score:** form contains resume text, job title, job description, required skills; submit `/resume/ats-score`. Display returned score and analysis only after inspecting exact route/service response. Do not invent score categories or thresholds.

**AI bullet improvement:** textarea for an existing resume bullet; call `/coach/improve-bullet`; show original and generated versions side by side with copy/apply controls. Never overwrite source text automatically.

**Coach chat:** chat thread with user and assistant messages; call `/coach/chat` for each turn. Persist/display conversation history only if returned or supported; do not assume a history-list endpoint exists. Provide sending, retry and error states.

### 7.6 Skill assessments

**Topics:** public topics list. **Start:** select a topic and call `/assessments/start`. Render only questions/options returned by backend. **Submit:** submit the exact `SubmitQuizRequest`; show score/result and explanation/feedback only if returned. **Badges:** fetch `/assessments/my-badges`, show verification status and earned badge metadata. Do not invent quiz content, scoring rules, timers or badge levels.

### 7.7 Mock interviews

**Start:** target-role setup using `StartInterviewRequest`. Render session questions returned by API. **Answer:** submit each answer using session ID and `SubmitAnswerRequest`; present feedback/score/strengths/improvements from the response. **History:** list past sessions and open detail. Do not claim audio/video recording or real-time speech functionality; no such endpoints are present in the catalogue.

### 7.8 Job board and recruiter ATS

**Public job board:** call `GET /jobs` with supported query filters (`q`, `job_type`, `remote_type`). Render job cards with title, company, location, type, remote type and salary only when returned. Detail via `GET /jobs/{job_id}`.

**Student actions:** save/unsave, apply, list saved jobs and personal applications. Apply form must match `JobApplyRequest`; do not assume a resume file upload is accepted by this route—the schema reference specifies the actual fields. Show application status using backend enum values: `applied`, `under_review`, `shortlisted`, `interview`, `accepted`, `rejected`.

**Recruiter jobs:** create/update job, optionally generate description first using `/jobs/ai-description`; show generated description as editable draft, not auto-published. Applicant table by job; candidate rank-all, compare selected candidates, status update, bulk status update, export CSV. Provide selection count and confirm bulk action. Preserve rank/score/tier/matched/missing skills only as returned.

**Job database values:** job type `full_time`, `part_time`, `internship`, `contract`; remote type `remote`, `hybrid`, `onsite`; job status `active`, `paused`, `closed`. Use exact enum strings in requests; map to readable labels only in UI.

### 7.9 Companies and talent directory

**Company directory:** public company list; show only fields returned. **My company:** recruiter-style roles can retrieve and upsert own company. Form fields follow `CompanyUpsertRequest` and schema: company name, industry, website, headquarters, company size, description.

**Talent directory:** authenticated endpoint; search using `q`. It returns university-verified students with academic summary and verified badges. Show privacy-conscious fields only; do not build contact/profile drill-down unless an endpoint supports it.

### 7.10 Scheduler

Build a three-step workflow:
1. Define candidates, interviewers, rooms, availability slots and rounds using `ScheduleSolveRequest`.
2. Call `POST /scheduler/solve`; show assignments, conflicts/unassigned items and solver output exactly as returned.
3. Save a reviewed schedule using `POST /scheduler/schedules`; list saved schedules using `GET /scheduler/schedules`.

Do not calculate assignments in the browser. The constraint satisfaction solver is backend-owned. Validate required arrays and identifiers against Pydantic schemas.

### 7.11 Messaging and notifications

**Messaging:** conversation inbox, selected conversation, message history, composer, unread indicator. Start/get conversation using `POST /messaging/conversations`; list conversations; fetch messages; send message; mark conversation read; refresh unread count. The backend restricts conversation participation—show a clear forbidden/not-found state if the user is not a participant. No websocket endpoint is documented; implement request-based refresh/polling only if needed and at a conservative interval, not assumed real-time delivery.

**Notifications:** dropdown/page with title, message, category, timestamp, read state. The list response includes `items` and `unread_count`. Support mark-one-read and mark-all-read. Do not add unsupported notification preferences or delete actions.

### 7.12 University verification

**Student request page:** submit university name, degree, student ID number, batch year and CGPA. Validate constraints: university name 2–150 chars; degree 2–120; student ID 2–60; batch year 2010–2035; CGPA 0–10. Show current request status via `/university/verify-request/me`. If already approved, explain that backend rejects another submission with `409 ALREADY_VERIFIED`.

**Officer/admin review page:** list requests, optionally filter by `status`; open request, approve/reject with optional remarks up to 500 chars. Show review result and note that backend attempts to notify the student.

### 7.13 Analytics and admin

**Readiness:** student/admin access only. Render backend readiness metrics, do not derive a competing readiness formula in the frontend.

**Placement what-if:** form based on `PlacementWhatIfRequest`; present baseline and simulated metrics side by side. It must be clear that the simulation does not overwrite historical profile/prediction data.

**Recruiter overview:** recruiter, placement officer, hr_demo and admin. Use returned aggregate metrics; avoid fabricated charts.

**Admin/officer summary:** call `/admin/summary`; render only fields returned. **Consented students:** paginated directory for placement officer only. **Users:** paginated admin-only table; role update uses backend-supported role enum. **Reference data:** skills, skill edges, career roles CRUD. Use confirmation and refresh related data after changes.

---

## 8. Database-aligned frontend data model

The frontend should treat the backend API as its application-data boundary. The supplied SQL schema is useful for understanding relationships and form constraints, not as permission to query tables from the browser.

| Domain | Main tables in supplied schema | Frontend usage |
|---|---|---|
| Identity/profile | `profiles`, `student_profiles` | Account context, personal and academic profile. |
| Skills/career graph | `skill_nodes`, `skill_edges`, `career_roles`, `role_required_skills`, `user_skills` | Skill selection, proficiency, role path and officer/admin graph tools. |
| ML | `model_registry`, `predictions`, `audit_log` | Model metadata, prediction results/history and audit-aware actions. |
| Jobs/ATS | `jobs`, `job_applications`, `saved_jobs`, `companies` | Job board, applications, recruiter pipeline and company profiles. |
| Interviews | `interview_sessions`, `interview_answers`, `interview_schedules` | Mock interview history/answers and recruiter schedule records. |
| Communication | `conversations`, `messages`, `notifications`, `coach_messages` | Inbox, chat, notification center and coach context. |
| Learning/verification | `skill_assessments`, `student_verifications` | Quiz results/badges and academic verification. |

Important schema details:
- Roles: `student`, `recruiter`, `placement_officer`, `hr_demo`, `admin`.
- Profile account status: `active`, `suspended`.
- Prediction type: `placement`, `attrition`.
- Job types: `full_time`, `part_time`, `internship`, `contract`.
- Remote types: `remote`, `hybrid`, `onsite`.
- Job status: `active`, `paused`, `closed`.
- Application statuses: `applied`, `under_review`, `shortlisted`, `interview`, `accepted`, `rejected`.
- Application AI tier: `green`, `yellow`, `red`.
- Skill category: `Foundation`, `Data`, `AI/ML`, `Web`, `Backend`, `Engineering`, `Soft skill`.
- User skill proficiency: integer 1–3.
- Interview session status: `in_progress`, `completed`.

The schema contains additional fields and constraints. For any request, use the corresponding Pydantic request schema and route implementation as the request contract; the SQL schema is not a substitute.

---

## 9. Error, loading and empty-state behavior

| Condition | Frontend behavior |
|---|---|
| Initial loading | Skeletons sized to the expected content; prevent duplicate action clicks. |
| Empty list | Feature-specific empty state and a valid action (e.g. create first job, start first interview). |
| `401 UNAUTHENTICATED` | Attempt one controlled token/session refresh if appropriate; otherwise route to login and preserve return path. |
| `403 FORBIDDEN` | Access-denied page/message; do not redirect to a misleading not-found page. |
| `404 NOT_FOUND` | Detail not found or deleted state; offer navigation back to list. |
| `409` conflict | Show specific conflict message (e.g. already verified); preserve form values where possible. |
| `422 VALIDATION_ERROR` | Map `error.details` to fields; show top-level message and field-level errors. |
| `429` rate limit | Explain temporary limit and allow retry after an appropriate delay if response provides it. |
| `503 SERVICE_UNAVAILABLE` | Explain service/model unavailable; retry action. |
| `500 INTERNAL_ERROR` | Generic safe message and support/reference identifier only if supplied. |
| Network/offline | Keep form draft where safe, show retry, do not claim mutation succeeded. |

Every feature page must implement:
- Initial loading state.
- Background refetch state where relevant.
- Empty state.
- Error state with retry.
- Form validation state.
- Mutation pending state.
- Mutation success/failure feedback.
- Permission-denied state when route can return `403`.

---

## 10. Phased implementation roadmap

Implement in the following order. Each phase must finish its acceptance criteria before the next phase starts. Do not skip integration tests and then build all pages at once.

### Phase 0 — Frontend foundation and API contract verification
**Purpose:** Establish the app skeleton and remove integration ambiguity before feature work.

Deliverables:
- Vite React app, Tailwind CSS, React Router, TanStack Query, HTTP client, Supabase JS Auth, React Hook Form/Zod, icon package.
- Feature folder structure and shared UI primitives.
- Environment configuration for API URL and Supabase public credentials.
- API client with token injection, JSON envelope handling, Blob support, multipart support and normalized errors.
- Route catalogue cross-check against running `/docs`.
- Basic responsive layout and design tokens.

Acceptance:
- Health check works.
- API client can call a public route and a protected route.
- Protected request contains Bearer token.
- CSV helper downloads a test Blob.
- No service-role key or secret is present in frontend bundle.

### Phase 1 — Authentication, role resolution and application shell
**Purpose:** Establish secure session lifecycle and role-aware navigation.

Deliverables:
- Login, registration, forgot password, change password.
- Auth provider/session listener, backend profile resolution, controlled refresh, logout.
- Public layout, authenticated shell, role guards and role-specific navigation.
- Access denied, suspended account and not-found screens.

Acceptance:
- All five roles land in the correct dashboard route.
- Directly visiting unauthorized frontend route is blocked at UX level.
- Backend `401`/`403` is handled correctly.
- Refresh/reload preserves valid session and re-resolves profile.

### Phase 2 — Profile, academic profile, skills and verification
**Purpose:** Complete the student identity and verified academic foundation.

Deliverables:
- Personal profile view/edit.
- Academic profile view/edit.
- Skill catalogue, user skill selection and proficiency replacement.
- Student verification submission/status.
- Officer/admin verification queue and review.

Acceptance:
- Data persists through APIs and reloads correctly.
- User skill update sends complete replacement list.
- All numeric and enum constraints match backend schemas.
- Approved verification conflict is shown accurately.

### Phase 3 — Student dashboard, career readiness and career path
**Purpose:** Deliver the core student career-planning experience.

Deliverables:
- Student dashboard/readiness.
- Career roles selector.
- Career path search and algorithm comparison.
- Placement what-if analysis for permitted roles.
- Role-aware next-action cards based only on actual data.

Acceptance:
- Readiness values come from backend.
- Career graph result is rendered from server response.
- All supported algorithm values are exact.
- What-if comparison does not mutate baseline display/data.

### Phase 4 — ML predictions and prediction history
**Purpose:** Integrate both model workflows and traceable history.

Deliverables:
- Placement schema-driven form and result.
- Attrition schema-driven form/demo with access gate.
- Prediction history filters, pagination, detail, delete and CSV export.
- Model metadata view where useful.

Acceptance:
- Forms use schema endpoints and exact request models.
- Warnings, factors, label and probabilities are presented without exaggeration.
- Disclaimers are visible.
- CSV exports are downloaded as files.
- History filters and pagination use supported query parameters only.

### Phase 5 — Resume studio and AI career coach
**Purpose:** Provide resume preparation and AI assistance.

Deliverables:
- PDF upload/parse.
- Raw resume text parse.
- ATS scoring form/result.
- Resume bullet improvement.
- Coach chat UI.

Acceptance:
- PDF sent as multipart field `file`.
- Text limits and required fields follow schemas.
- Generated content is reviewable and never auto-applied.
- Exact response shape is confirmed from source or `/docs` before score/result UI is finalized.

### Phase 6 — Assessments, badges and mock interviews
**Purpose:** Build measurable skill practice and interview preparation.

Deliverables:
- Public assessment topic catalogue.
- Quiz start/question/submit/result flow.
- Verified badge list.
- Mock interview start, question/answer flow, feedback and history/detail.

Acceptance:
- UI renders questions and options returned by backend.
- Submit payload matches schema.
- No invented timers, scoring rules, audio/video, or question content.
- Session state and completed state are handled.

### Phase 7 — Public job board and student applications
**Purpose:** Enable job discovery and student application lifecycle.

Deliverables:
- Public jobs list/search/filter/detail.
- Save/unsave jobs.
- Apply form.
- Saved jobs and personal applications pages.
- Application status timeline.

Acceptance:
- Filters use `q`, `job_type`, `remote_type`.
- Application status labels map exact backend values.
- Duplicate application and other API conflicts are surfaced.
- Public routes work without a session where backend permits.

### Phase 8 — Recruiter workspace, company profile and ATS
**Purpose:** Enable employer-side job and applicant management.

Deliverables:
- Company directory and company profile form.
- Recruiter job list/create/edit.
- AI job description drafting.
- Applicant pipeline/table and application detail.
- Rank all, compare candidates, single/bulk status updates and CSV export.
- Recruiter overview analytics.

Acceptance:
- Role access is enforced by backend.
- Generated job description is a draft until recruiter saves.
- Bulk status action requires explicit selection and confirmation.
- Candidate comparison and rank display use returned API data.
- CSV file is downloaded as Blob.

### Phase 9 — Talent directory, scheduler and messaging
**Purpose:** Complete recruiter/officer collaboration workflows.

Deliverables:
- Verified talent directory with query search.
- Interview scheduler inputs, solve results and saved schedules.
- Conversation inbox/thread, send, mark read, unread count.
- Shared messaging navigation and notifications integration.

Acceptance:
- Scheduler assignments are computed only by backend.
- Conversations cannot be opened unless the API allows the user as participant.
- Message read/unread state matches API.
- Do not promise websocket/instant delivery unless implemented separately.

### Phase 10 — Admin/officer operations and final analytics
**Purpose:** Complete privileged operations and operational visibility.

Deliverables:
- Admin/officer summary dashboards.
- Consented student listing.
- Admin user listing and role changes.
- Skill, skill-edge and career-role CRUD.
- Final readiness/recruiter analytics and permissions audit.

Acceptance:
- Admin-only and officer-only pages are distinguished correctly.
- Destructive operations require confirmation.
- Related query caches refresh after CRUD.
- No unsupported audit-log browser screen is added unless a read endpoint exists.

### Phase 11 — Quality, security, responsive QA and release
**Purpose:** Verify complete feature coverage and deployment readiness.

Deliverables:
- Component, hook/API and route tests.
- Role-based navigation tests.
- API contract tests for every feature module.
- Responsive testing at mobile/tablet/desktop.
- Accessibility pass and keyboard-only workflows.
- Production environment and deployment documentation.

Acceptance:
- Every endpoint in Section 11 is either integrated into a UI flow or explicitly marked as intentionally backend-only / no standalone screen.
- No fake data in production UI.
- No exposed secret keys.
- All five role journeys are manually verified.
- Loading, empty, error, forbidden, validation and success states are covered.

---

## 11. Complete backend endpoint-to-frontend mapping (91 endpoints)

All paths below include `/api/v1`. Roles are the backend-declared access rules. “Authenticated” means any role accepted by the route dependency. Public/no bearer means no bearer dependency was detected in the route; still verify any internal access checks and deployment policy.

### Health (1)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/health` | Public | Phase 0: optional connection status/diagnostic; do not expose internal diagnostics to normal users. |

### Authentication (7)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| POST | `/auth/register` | Public | Phase 1: registration form; body `RegisterRequest`. |
| POST | `/auth/login` | Public | Phase 1: login form; body `LoginRequest`. |
| POST | `/auth/refresh` | Public | Phase 1: controlled session refresh; body `RefreshTokenRequest`. |
| POST | `/auth/logout` | Authenticated | Phase 1: sign-out workflow. |
| POST | `/auth/forgot-password` | Public | Phase 1: forgot-password form; body `ForgotPasswordRequest`. |
| POST | `/auth/change-password` | Authenticated | Phase 1: security settings; body `ChangePasswordRequest`. |
| GET | `/auth/me` | Authenticated | Phase 1: resolve backend auth/profile context. |

### Profile and skills (6)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/me` | Authenticated | Phase 2: personal profile. |
| PATCH | `/me` | Authenticated | Phase 2: update personal profile; body `ProfileUpdate`. |
| GET | `/me/student-profile` | student | Phase 2: academic profile. |
| PUT | `/me/student-profile` | student | Phase 2: create/replace academic profile; body `StudentProfileUpsert`. |
| GET | `/me/skills` | student | Phase 2: current skill selections. |
| PUT | `/me/skills` | student | Phase 2: replace full skill list; body `UserSkillsReplace`. |

### Skills catalogue (1)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/skills` | Authenticated | Phase 2: grouped skills catalogue and skill picker. |

### Placement prediction (2)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/placement/schema` | student, placement_officer, admin | Phase 4: generate placement form from model schema. |
| POST | `/placement/predict` | student, placement_officer, admin | Phase 4: run placement estimate; body `PlacementPredictRequest`. |

### Attrition prediction (2)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/attrition/schema` | Route uses `_check_attrition_access`; confirm exact access behavior in source | Phase 4: generate attrition form from schema. |
| POST | `/attrition/predict` | Route uses `_check_attrition_access`; confirm exact access behavior in source | Phase 4: demonstration estimate; body `AttritionPredictRequest`; display employment-use disclaimer. |

### Career path (3)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/career-path/roles` | student, admin | Phase 3: target career role selector. |
| POST | `/career-path/search` | student, admin | Phase 3: career path result; body `CareerPathSearchRequest`. |
| POST | `/career-path/compare` | student, admin | Phase 3: compare supported path algorithms; body `CareerPathCompareRequest`. |

### Resume and ATS (3)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| POST | `/resume/parse` | Authenticated | Phase 5: PDF upload; multipart field `file`. |
| POST | `/resume/parse-text` | Authenticated | Phase 5: parse pasted resume text; body `ResumeTextParseRequest`. |
| POST | `/resume/ats-score` | Authenticated | Phase 5: resume-to-job ATS analysis; body `ATSScoreRequest`. |

### AI Career Coach (2)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| POST | `/coach/chat` | Authenticated | Phase 5: coach conversation turn; body `CoachChatRequest`. |
| POST | `/coach/improve-bullet` | Authenticated | Phase 5: rewrite one resume bullet; body `BulletImproveRequest`. |

### Skill assessments (4)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/assessments/topics` | Public | Phase 6: assessment topic catalogue. |
| POST | `/assessments/start` | student, admin | Phase 6: start quiz; body `StartQuizRequest`. |
| POST | `/assessments/submit` | student, admin | Phase 6: submit quiz; body `SubmitQuizRequest`. |
| GET | `/assessments/my-badges` | student, admin | Phase 6: verified badges. |

### Mock interviews (4)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| POST | `/interviews/start` | student, admin | Phase 6: create mock interview; body `StartInterviewRequest`. |
| POST | `/interviews/{session_id}/answer` | student, admin | Phase 6: submit answer; body `SubmitAnswerRequest`. |
| GET | `/interviews/history/me` | student, admin | Phase 6: interview history. |
| GET | `/interviews/{session_id}` | student, admin | Phase 6: session detail/feedback. |

### Jobs and ATS (17)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/jobs` | Public | Phase 7: job board; query `q`, `job_type`, `remote_type`. |
| GET | `/jobs/{job_id}` | Public | Phase 7: job detail. |
| POST | `/jobs` | recruiter, placement_officer, hr_demo, admin | Phase 8: create job; body `JobCreateRequest`. |
| PATCH | `/jobs/{job_id}` | recruiter, placement_officer, hr_demo, admin | Phase 8: update job; body `JobUpdateRequest`. |
| POST | `/jobs/ai-description` | recruiter, placement_officer, hr_demo, admin | Phase 8: draft job description; body `JobDescriptionDraftRequest`. |
| POST | `/jobs/{job_id}/save` | student, admin | Phase 7: save job. |
| DELETE | `/jobs/{job_id}/save` | student, admin | Phase 7: unsave job. |
| POST | `/jobs/{job_id}/apply` | student, admin | Phase 7: apply; body `JobApplyRequest`. |
| GET | `/jobs/saved/me` | student, admin | Phase 7: saved jobs. |
| GET | `/jobs/applications/me` | student, admin | Phase 7: my applications. |
| GET | `/jobs/{job_id}/applications` | recruiter, placement_officer, hr_demo, admin | Phase 8: applicant pipeline for one job. |
| PATCH | `/jobs/applications/{application_id}/status` | recruiter, placement_officer, hr_demo, admin | Phase 8: update one application; body `ApplicationStatusUpdateRequest`. |
| PATCH | `/jobs/applications/bulk-status` | recruiter, placement_officer, hr_demo, admin | Phase 8: bulk status change; body `BulkApplicationStatusRequest`. |
| POST | `/jobs/{job_id}/rank-all` | recruiter, placement_officer, hr_demo, admin | Phase 8: rank candidates for a job. |
| POST | `/jobs/{job_id}/compare-candidates` | recruiter, placement_officer, hr_demo, admin | Phase 8: compare candidates; body `CompareCandidatesRequest`. |
| GET | `/jobs/{job_id}/export` | recruiter, placement_officer, hr_demo, admin | Phase 8: export job applicants CSV (Blob). |

### Companies and talent directory (4)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/companies` | Public | Phase 8: public company directory. |
| GET | `/companies/me` | recruiter, placement_officer, hr_demo, admin | Phase 8: own company profile. |
| PUT | `/companies/me` | recruiter, placement_officer, hr_demo, admin | Phase 8: create/update company profile; body `CompanyUpsertRequest`. |
| GET | `/companies/talent-directory` | Authenticated | Phase 9: verified talent directory; query `q`. |

### Interview scheduler (3)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/scheduler/schedules` | recruiter, placement_officer, hr_demo, admin | Phase 9: saved schedules. |
| POST | `/scheduler/schedules` | recruiter, placement_officer, hr_demo, admin | Phase 9: save schedule; body `ScheduleSaveRequest`. |
| POST | `/scheduler/solve` | recruiter, placement_officer, hr_demo, admin | Phase 9: run CSP scheduler; body `ScheduleSolveRequest`. |

### Messaging (6)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/messaging/conversations` | Authenticated | Phase 9: inbox list. |
| POST | `/messaging/conversations` | Authenticated | Phase 9: get/create conversation; body `StartConversationRequest`. |
| GET | `/messaging/conversations/{conv_id}/messages` | Authenticated | Phase 9: conversation messages. |
| POST | `/messaging/conversations/{conv_id}/messages` | Authenticated | Phase 9: send message; body `SendMessageRequest`. |
| POST | `/messaging/conversations/{conv_id}/read` | Authenticated | Phase 9: mark conversation read. |
| GET | `/messaging/unread-count` | Authenticated | Phase 9: header unread badge. |

### Notifications (3)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/notifications` | Authenticated | Shared header/menu and notifications page; response contains items + unread_count. |
| PATCH | `/notifications/{notification_id}/read` | Authenticated | Mark one notification read. |
| POST | `/notifications/read-all` | Authenticated | Mark all notifications read. |

### Predictions history and model registry (5)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/predictions` | Authenticated | Phase 4: list history; query `type`, `from`, `to`, `page`, `page_size`. |
| GET | `/predictions/{prediction_id}` | Authenticated | Phase 4: prediction detail. |
| DELETE | `/predictions/{prediction_id}` | Authenticated | Phase 4: delete own prediction. |
| GET | `/predictions/export` | Authenticated | Phase 4: download predictions CSV (Blob). |
| GET | `/models` | Authenticated | Phase 4: model registry/metadata display if useful. |

### Analytics (3)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/analytics/readiness` | student, admin | Phase 3: career readiness dashboard. |
| POST | `/analytics/placement-what-if` | student, placement_officer, admin | Phase 3: baseline-vs-simulated comparison; body `PlacementWhatIfRequest`. |
| GET | `/analytics/recruiter-overview` | recruiter, placement_officer, hr_demo, admin | Phase 8: recruiter analytics. |

### University verification (4)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| POST | `/university/verify-request` | student, admin | Phase 2: submit verification; body `VerificationSubmitRequest`. |
| GET | `/university/verify-request/me` | student, admin | Phase 2: current verification status. |
| GET | `/university/verifications` | placement_officer, admin | Phase 2: review queue; query `status`. |
| POST | `/university/verifications/{student_id}/review` | placement_officer, admin | Phase 2: approve/reject; body `VerificationReviewRequest`. |

### Admin and placement officer (12)

| Method | Endpoint | Backend access | Frontend placement / use |
|---|---|---|---|
| GET | `/admin/summary` | placement_officer, admin | Phase 10: officer/admin overview. |
| GET | `/admin/students` | placement_officer | Phase 10: consented student list; pagination. |
| GET | `/admin/users` | admin | Phase 10: user management; pagination. |
| PATCH | `/admin/users/{user_id}/role` | admin | Phase 10: update user role; body `RoleUpdateRequest`. |
| POST | `/admin/skills` | placement_officer, admin | Phase 10: create skill; body `SkillNodeCreate`. |
| PATCH | `/admin/skills/{skill_id}` | placement_officer, admin | Phase 10: update skill; body `SkillNodeUpdate`. |
| DELETE | `/admin/skills/{skill_id}` | placement_officer, admin | Phase 10: delete skill. |
| POST | `/admin/skill-edges` | placement_officer, admin | Phase 10: create graph edge; body `SkillEdgeCreate`. |
| DELETE | `/admin/skill-edges/{edge_id}` | placement_officer, admin | Phase 10: delete graph edge. |
| POST | `/admin/roles` | placement_officer, admin | Phase 10: create career role; body `CareerRoleCreate`. |
| PATCH | `/admin/roles/{role_id}` | placement_officer, admin | Phase 10: update career role; body `CareerRoleUpdate`. |
| DELETE | `/admin/roles/{role_id}` | placement_officer, admin | Phase 10: delete career role. |

**Endpoint coverage count:** 1 health + 7 auth + 6 profile + 1 skills + 2 placement + 2 attrition + 3 career path + 3 resume + 2 coach + 4 assessments + 4 interviews + 17 jobs + 4 companies/talent + 3 scheduler + 6 messaging + 3 notifications + 5 predictions/models + 3 analytics + 4 verification + 12 admin/officer = **91 endpoints**.

---

## 12. Request schema implementation checklist

The technical reference includes a full Pydantic request schema catalogue. Implement each form against its named request model; the most important frontend rules are:

- `RegisterRequest`, `LoginRequest`, `RefreshTokenRequest`, `ForgotPasswordRequest`, `ChangePasswordRequest`: inspect exact fields in source; do not add a role selector unless supported.
- `ProfileUpdate`, `StudentProfileUpsert`, `UserSkillsReplace`: profile and student profile are separate resources; skills update is full replacement.
- `PlacementPredictRequest`, `AttritionPredictRequest`: use schema endpoint and exact allowed features; extra fields are forbidden on ML schemas.
- `CareerPathSearchRequest`, `CareerPathCompareRequest`: use `role_slug` and supported algorithm values.
- `ResumeTextParseRequest`, `ATSScoreRequest`, `BulletImproveRequest`, `CoachChatRequest`: respect source text limits and exact field names.
- `StartQuizRequest`, `SubmitQuizRequest`, `StartInterviewRequest`, `SubmitAnswerRequest`: render only server-provided question/option data.
- `JobCreateRequest`, `JobUpdateRequest`, `JobApplyRequest`, `ApplicationStatusUpdateRequest`, `BulkApplicationStatusRequest`, `CompareCandidatesRequest`, `JobDescriptionDraftRequest`: preserve exact job/application enums.
- `CompanyUpsertRequest`, `ScheduleSolveRequest`, `ScheduleSaveRequest`, `StartConversationRequest`, `SendMessageRequest`: use exact Pydantic declarations.
- `VerificationSubmitRequest`, `VerificationReviewRequest`, `RoleUpdateRequest`, `SkillNodeCreate`, `SkillNodeUpdate`, `SkillEdgeCreate`, `CareerRoleCreate`, `CareerRoleUpdate`: use exact required fields and constraints.

If the technical reference only names a request schema but does not document a response model, inspect the corresponding route body and service function before designing the result component.

---

## 13. Testing and definition of done

### Automated tests

- API client: Bearer token, base URL, envelope unwrap, error normalization, multipart upload, Blob download.
- Auth: session restore, refresh failure, logout, suspended account, role routing.
- Feature hooks: query keys, loading/error/success, cache invalidation.
- Forms: required fields, boundaries, enum values, 422 mapping.
- Role access: each route group rendered for each role; forbidden routes hidden and direct route blocked.
- Critical workflows: placement prediction, resume parse/ATS, quiz submit, interview answer, job apply, recruiter status update, schedule solve/save, verification review, admin role change.
- Responsive and accessibility checks.

### Manual QA matrix

| Role | Critical end-to-end journey |
|---|---|
| Student | Register/login → complete profile → add skills → submit verification → readiness/career path → placement estimate → resume parse/ATS → assessment → mock interview → job search/save/apply → messages/notifications → prediction history. |
| Recruiter | Login → company profile → create job/AI draft → view applicants → rank/compare → update statuses/bulk action → export CSV → schedule interviews → message candidate → analytics. |
| Placement officer | Login → summary → view consented students → review verification → manage skills/career graph → placement what-if → recruiter/ATS operations where allowed. |
| HR demo | Login → recruiter overview → jobs/applicants → scheduler → messaging where allowed. |
| Admin | Login → admin summary → users/role management → skill/edge/role CRUD → verification review and other explicitly permitted routes. |

### Release checklist

- [ ] All 91 backend endpoints are mapped and accounted for.
- [ ] No invented API endpoints or request fields.
- [ ] All request forms follow backend Pydantic schemas.
- [ ] All five roles and exact backend route guards are respected.
- [ ] No direct Supabase data-table calls from frontend.
- [ ] No backend secrets or service-role key in frontend.
- [ ] All CSV endpoints download correctly.
- [ ] All loading/empty/error/forbidden/validation states exist.
- [ ] Desktop/tablet/mobile layouts are usable.
- [ ] Disclaimers appear on ML estimate pages.
- [ ] `/docs` runtime contract has been checked before final acceptance.

---

## 14. Source references and implementation boundaries

This specification is derived from:
1. `TALENTIQ_Backend-main.zip`: actual FastAPI router registration, route handlers, service/repository behavior, Pydantic schemas, ML schema logic and algorithms.
2. `TalentIQ_Backend_Technical_Reference_for_Claude.md` and its DOCX counterpart: backend architecture, 91-endpoint catalogue, schema catalogue and known limitations.
3. Separately supplied `schema.sql`: corrected database tables, enums, relationships and constraints.

### Important verification notes

- The route archive statically contains 91 decorated handlers; confirm actual runtime registration with `GET /docs`.
- Some endpoints do not declare dedicated response Pydantic models. Inspect handler/service or runtime OpenAPI before hard-coding response types.
- The attrition route uses a custom access dependency; do not assume it is anonymously accessible just because a bearer dependency is not obvious in the short route catalogue.
- The SQL schema includes data structures that are not all exposed as read endpoints. Do not create frontend pages for tables without API support.
- There is no documented websocket endpoint, audit-log read endpoint, user-management create/delete endpoint, notification preferences endpoint, or resume file-storage endpoint. Do not invent these features.
- The archive includes an environment file. Do not copy any values from it into this document or frontend.
- The frontend must not execute SQL, use the Supabase service-role key, or bypass FastAPI for application operations.

**Implementation priority:** complete Phases 0–4 first to establish authentication, profile data, career readiness and prediction workflows. Then continue sequentially through Phases 5–11.
