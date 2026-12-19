# TalentIQ — Phase 10 Implementation Prompt: Admin and Officer Operations

You are implementing **Phase 10** of the TalentIQ frontend project.

Your task is to build a complete, functional administrative and placement-officer workspace by integrating the existing FastAPI backend.

This is a frontend implementation phase. The existing backend is the source of truth and must remain unchanged.

## 1. Mandatory Project Review

Before writing any code, inspect:

1. `TALENTIQ_Frontend_Implementation_Specification.md`
2. `TalentIQ_Backend_Technical_Reference_for_Claude.md`, if available.
3. The complete `TALENTIQ_Implementation_Tracker.md`.
4. Existing frontend source code and completed Phases 0–9.
5. The actual FastAPI backend source code.
6. Backend OpenAPI documentation at `http://127.0.0.1:8000/openapi.json` or `/docs`, when available.

Do not assume that the previous phase implementations are incomplete. Reuse existing components, API functions, hooks, schemas, layouts, and utilities wherever possible.

Do not recreate features that are already implemented.

## 2. Backend Contract Inspection — First Priority

Before implementing administrative pages, inspect all backend routes, schemas, services, repositories, database tables, and authorization dependencies related to:

- Admin operations and administration.
- Placement officer operations.
- User and account management.
- Student verification and review.
- Recruiter and company management.
- Job and application oversight.
- Prediction and ML model administration.
- System analytics and reporting.
- Notifications and operational monitoring.
- Account status, permissions, and role management.

Identify the exact operations supported by the backend.

Create an internal endpoint matrix containing:

| Field | Required information |
|---|---|
| Method | HTTP method |
| Endpoint | Exact API path |
| Roles | Permitted backend roles |
| Request | Exact request schema |
| Response | Actual response structure |
| Authorization | Ownership and access restrictions |
| Errors | Actual HTTP status codes and error responses |

**Important:** The tracker already documents the following implemented administrative functionality:

- Officer/admin university verification review:
  - `GET /university/verifications`
  - `POST /university/verifications/{student_id}/review`
- Verification queue filtering by `pending`, `approved`, and `rejected`.

Inspect the existing Phase 2 implementation before deciding whether any changes are needed. Do not create duplicate verification pages or duplicate API integrations.

If the backend does not expose a required administrative operation, document the limitation instead of inventing an endpoint or implementing fake functionality.

## 3. Admin Workspace

Build a dedicated administrative workspace using only verified backend capabilities.

Potential areas to investigate and implement when supported:

- Administrative dashboard and operational statistics.
- User/account overview and management.
- Student verification oversight.
- Recruiter and company oversight.
- Job listing and application oversight.
- ML prediction and model information.
- Platform activity and operational reports.
- Administrative notifications.

For every feature:

1. Identify its actual backend endpoint.
2. Verify its response and request schemas.
3. Confirm the permitted roles.
4. Implement the frontend API integration.
5. Build the corresponding UI.
6. Handle loading, empty, error, success, and unauthorized states.

Do not display fabricated statistics, user records, activity logs, or system health indicators.

## 4. Placement Officer Workspace

Build a placement officer workspace based on the operations actually available to `placement_officer`.

Investigate and implement supported functionality such as:

- Placement overview and analytics.
- Student verification review.
- Talent discovery and directory access.
- Recruiter/company oversight.
- Job and application monitoring.
- Interview scheduling.
- Placement-related reports.

Reuse the existing Phase 2, 3, 8, and 9 functionality where appropriate.

Do not duplicate existing pages just to create a separate officer dashboard. Reuse existing feature pages and components where the role permissions permit access.

## 5. Role-Based Access Control

Use the existing roles:

- `student`
- `recruiter`
- `placement_officer`
- `hr_demo`
- `admin`

Inspect actual backend authorization rules for every administrative endpoint.

Requirements:

- Use the existing `RequireRole` component.
- Use the backend-resolved role from `AuthProvider`.
- Restrict sidebar navigation according to verified role permissions.
- Prevent unauthorized users from accessing administrative routes.
- Display a clear access-denied page.
- Handle backend `401` and `403` responses properly.
- Never treat frontend route protection as a replacement for backend authorization.

Do not assume that every administrative feature is available to both `admin` and `placement_officer`.

## 6. Frontend Architecture

Follow the existing project architecture.

Stack:

- React 19
- Vite 8
- JavaScript
- Tailwind CSS v4
- React Router v7
- TanStack Query v5
- Axios
- Supabase JS Auth
- React Hook Form
- Zod
- Lucide React

Use the existing feature-based structure:

`src/features/<feature>/{api,hooks,schemas,components,pages}`

Follow these conventions:

- API requests through `src/lib/api/client.js`.
- Error handling through existing API error utilities.
- Feature-scoped TanStack Query keys.
- Correct query invalidation after mutations.
- Zod schemas matching the actual Pydantic contracts.
- React Hook Form for forms.
- Existing toast notifications.
- Existing shared UI components.
- Existing layouts and route guards.

Do not introduce another state-management library or unnecessary dependencies.

Do not access Supabase tables directly from the frontend. All application data must use the existing FastAPI API.

## 7. UI/UX Requirements

The administrative interface must maintain the existing TalentIQ design system.

Design direction:

- Modern, professional SaaS administration interface.
- Clean and minimal layout.
- Clear information hierarchy.
- Responsive desktop, tablet, and mobile layouts.
- Consistent typography, spacing, colors, and components.
- Professional tables, filters, cards, and detail panels.
- Useful empty states and loading skeletons.
- Clear confirmation dialogs for destructive or consequential actions.
- Accessible controls and readable status indicators.

Avoid:

- Generic AI dashboard designs.
- Excessive gradients.
- Excessive glassmorphism.
- Unnecessary animations.
- Fake charts or statistics.
- Decorative components that do not provide functionality.

## 8. Data Integrity and Security

Follow the existing project security rules:

- Never fabricate backend data.
- Never invent API fields, statuses, permissions, or business rules.
- Never expose sensitive information unnecessarily.
- Never place sensitive student or applicant information in URLs.
- Never store sensitive information in `localStorage` or `sessionStorage`.
- Never log sensitive records or tokens.
- Never use `dangerouslySetInnerHTML`.
- Never bypass backend authorization.
- Do not implement destructive actions unless the backend explicitly supports them.

For missing backend capabilities, provide a clear explanation in the implementation report.

## 9. Suggested Phase 10 Subphases

Organize implementation into these subphases. Adjust the actual feature scope after backend inspection.

### 10.1 — Backend Contract and Permission Audit
- Inspect all admin/officer endpoints.
- Verify schemas and response structures.
- Document role permissions.
- Identify unsupported operations.
- Prepare the endpoint matrix.

### 10.2 — Administrative Dashboard
- Implement supported admin overview metrics.
- Display actual backend statistics.
- Add relevant navigation and operational summaries.

### 10.3 — User and Account Operations
- Implement only user/account operations supported by the backend.
- Follow exact account ownership and authorization rules.
- Do not create fake account-management functionality.

### 10.4 — Placement Officer Workspace
- Implement supported officer-specific overview and operations.
- Reuse existing verification, talent directory, scheduler, recruiter, and analytics functionality where appropriate.
- Avoid duplicate feature implementations.

### 10.5 — Administrative Monitoring and Reports
- Integrate supported analytics, prediction summaries, reporting, and export functionality.
- Use actual backend response data.
- Do not fabricate platform activity or monitoring data.

### 10.6 — Routing, Navigation, and Role Permissions
- Add verified administrative routes.
- Update role-filtered sidebar navigation.
- Test direct route access for all relevant roles.
- Preserve existing application routes.

### 10.7 — Integration Testing and Acceptance
- Verify endpoint integration.
- Test Zod schemas and API payloads.
- Test role restrictions.
- Test error handling.
- Run lint and production build.
- Update the implementation tracker.

## 10. Testing Requirements

Before marking Phase 10 complete:

1. Verify all integrated endpoints against backend OpenAPI and source schemas.
2. Test request payloads and response handling.
3. Test Zod validation boundaries.
4. Test loading, empty, error, and success states.
5. Verify query invalidation after mutations.
6. Verify `401` and `403` behavior.
7. Verify role-specific navigation and route guards.
8. Run `npx oxlint .`.
9. Run `npm run build`.
10. Run relevant frontend and FastAPI TestClient tests where practical.

Do not claim live authenticated Supabase testing has passed unless it was actually performed.

Clearly distinguish static verification, mocked tests, FastAPI TestClient tests, and live authenticated end-to-end testing.

## 11. Implementation Tracker

Update `TALENTIQ_Implementation_Tracker.md` after implementation.

Update:

- Phase 10 status.
- Subphase checklist.
- Features implemented.
- Files created and modified.
- API endpoints integrated.
- Verified role permissions.
- Tests performed.
- Known backend limitations.
- Remaining live E2E testing.

Only mark a subphase complete after its implementation and required verification are finished.

Do not mark the entire phase complete simply because its pages have been created.

## 12. Final Implementation Report

At the end, provide a structured report containing:

1. Administrative features implemented.
2. Placement officer features implemented.
3. Backend endpoints integrated.
4. Role permissions verified.
5. Files created and modified.
6. Tests performed and their actual results.
7. Unsupported backend operations.
8. Known limitations.
9. Remaining live Supabase E2E tests.
10. Updated Phase 10 tracker status.

## Final Instructions

- Work directly inside the existing TalentIQ frontend project.
- Do not rewrite the project architecture.
- Do not modify backend files, database schemas, SQL migrations, or backend business logic.
- Do not recreate completed Phase 2–9 functionality.
- Do not add fake features to make the admin dashboard appear complete.
- Inspect before implementing.
- Implement in small, verifiable subphases.
- Preserve existing functionality and avoid unnecessary changes.

**The objective is to deliver a genuinely functional Admin and Placement Officer workspace, fully integrated with the existing backend—not a static administrative dashboard.**