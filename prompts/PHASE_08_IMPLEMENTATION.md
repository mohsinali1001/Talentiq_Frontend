# TalentIQ — Phase 8 Implementation Prompt
## Recruiter Workspace and Applicant Tracking System (ATS)

**Role:** Act as a senior frontend engineer responsible for implementing Phase 8 of TalentIQ.

**Environment:** Antigravity IDE — Hydrogen 4

**Project:** TalentIQ  
**Frontend:** React 19, Vite 8, JavaScript, Tailwind CSS v4  
**Routing:** React Router v7  
**Server state:** TanStack Query v5  
**HTTP client:** Axios  
**Forms:** React Hook Form + Zod  
**Icons:** Lucide React  
**Backend:** Existing Python FastAPI backend with Supabase PostgreSQL and Supabase Auth.

**API base URL:** `http://127.0.0.1:8000/api/v1`

---

# 1. Mission

Implement **Phase 8 — Recruiter Workspace and ATS** in the existing TalentIQ frontend.

The objective is to provide recruiters with a functional workspace where they can manage their recruitment activities, review job applications, evaluate candidates, and perform applicant-tracking operations supported by the existing backend.

This is an extension of the existing TalentIQ application, not a new application.

Phase 8 must integrate with the existing backend and follow the architecture, UI conventions, authentication system, routing, and API integration patterns already established in Phases 0–7.

The implementation must be based on actual backend functionality. Do not invent endpoints, request fields, response fields, permissions, status transitions, or business rules.

# 2. Mandatory instructions

## 2.1 Read the implementation tracker first

Before modifying any code:

1. Locate and read the complete TalentIQ Implementation Tracker.
2. Review the Phase 0–7 implementation records.
3. Review the API Integration Record.
4. Review the Architecture Decisions.
5. Review the Known Issues section.
6. Identify existing reusable components, hooks, API utilities, layouts, guards, and routing conventions.

The tracker is the primary record of implementation progress.

**Important:** Phases 0–7 are already implemented and verified through static, contract, and build checks. Do not unnecessarily rewrite or refactor them.

Phase 2–7 live authenticated Supabase E2E testing remains pending. Do not represent that testing as completed.

## 2.2 Backend must remain unchanged

This phase is strictly a frontend implementation.

Do not modify:

- FastAPI backend source files.
- Backend API routes or controllers.
- Pydantic schemas.
- Backend services or repositories.
- Supabase database schema.
- SQL migrations or database functions.
- Row-level security policies.
- Authentication implementation.
- Backend environment variables or configuration.

Do not attempt to fix frontend integration problems by changing backend code.

If a required recruiter feature is not supported by the existing backend, document the limitation and report it. Do not create a fake frontend implementation to conceal the missing functionality.

## 2.3 Preserve the existing frontend architecture

Use the existing project architecture.

Important existing conventions:

- Feature-based architecture under `src/features/`.
- API modules inside feature-specific `api/` folders.
- Feature-specific query key factories.
- React Query hooks for server state.
- Zod schemas for validation.
- React Hook Form for forms.
- Shared layouts and UI components.
- Existing Axios client and API error normalization.
- Existing authentication provider and role-based guards.

Use JavaScript (`.js` and `.jsx`), not TypeScript.

Do not introduce unnecessary dependencies.

Do not create duplicate versions of existing shared components.

# 3. Required project inspection

Before implementing Phase 8, inspect the following.

### Frontend

Inspect the existing implementation of:

- `src/lib/api/client.js`
- `src/lib/api/errors.js`
- `src/lib/api/download.js`
- `src/app/App.jsx`
- `src/app/layouts/AppShell.jsx`
- `src/app/guards/RequireRole.jsx`
- Authentication provider and available profile/role information.
- Existing shared UI components.
- Phase 7 job board and student application implementation.
- Existing feature folders for recruiter and ATS functionality, if present.

Pay particular attention to Phase 7 because it already implements:

- Public job listings.
- Job details.
- Job saving and unsaving.
- Student job applications.
- Saved jobs.
- Student application history.
- Application status display.

Phase 8 should extend the existing recruitment workflow rather than duplicate student-facing functionality.

### Backend

Inspect the actual backend source code and OpenAPI specification.

Start with the relevant backend modules, including:

- `app/api/v1/jobs.py`
- Any recruiter-specific API modules.
- Any ATS-specific API modules.
- Relevant Pydantic schemas under `app/schemas/`.
- Relevant services under `app/services/`.
- Relevant repositories under `app/repositories/`.
- Relevant database tables and relationships in `supabase/schema.sql`.
- Authentication and role dependencies used by recruiter endpoints.

Use the actual project paths if the backend structure differs.

Also inspect the running FastAPI OpenAPI document at:

`http://127.0.0.1:8000/openapi.json`

Use `/docs` when necessary to inspect endpoint documentation.

### Contract verification is mandatory

For every relevant endpoint, identify:

1. HTTP method.
2. Exact endpoint path.
3. Authentication requirements.
4. Permitted roles.
5. Path parameters.
6. Query parameters.
7. Request body schema.
8. Required and optional fields.
9. Field types and validation boundaries.
10. Response structure.
11. Possible error responses.
12. Relevant business rules.
13. Database ownership and access restrictions.

Pay particular attention to recruiter ownership. Verify whether recruiters can access only their own jobs and applicants, and how the backend enforces this.

Before implementation, create a concise endpoint contract matrix for Phase 8.

**Do not guess missing API contracts.** If an endpoint or response structure cannot be verified from backend source or OpenAPI, do not implement against an assumed contract. Record the uncertainty and ask for clarification if it blocks implementation.

# 4. Phase 8 functional scope

Phase 8 is named:

**Recruiter Workspace and ATS**

Investigate and implement the following functional areas where corresponding backend functionality exists.

## 4.1 Recruiter dashboard

Create a recruiter-focused dashboard using actual backend data.

Potential dashboard information includes:

- Recruiter's active job listings.
- Total applications received.
- Applications awaiting review.
- Shortlisted candidates.
- Interview-stage candidates.
- Recently received applications.
- Recruitment activity summaries.

Only display metrics that can be obtained from verified backend endpoints or accurately derived from returned records.

Do not generate fake dashboard statistics.

If the backend does not provide a dedicated dashboard endpoint, determine whether the available recruiter endpoints provide enough information to calculate specific metrics reliably.

Clearly distinguish calculated frontend summaries from official backend metrics.

## 4.2 Recruiter job management

Investigate whether recruiters can create, edit, publish, close, or delete their own job listings.

Implement the operations supported by the backend.

Potential functionality:

- View recruiter-owned jobs.
- View job details.
- Create a job listing.
- Edit an existing listing.
- Publish or activate a listing.
- Close an active listing.
- Delete a listing, if supported.
- View job status.

For every operation, verify:

- Exact request schema.
- Required fields.
- Optional fields.
- Job status values.
- Ownership restrictions.
- Allowed status transitions.
- Success response.
- Conflict and validation errors.

Do not assume the public `GET /jobs` endpoint is sufficient for recruiter-owned job management.

Do not allow recruiters to edit or delete another recruiter's jobs unless the backend explicitly permits it.

Reuse the existing Phase 7 job data structures and UI patterns where appropriate.

## 4.3 Applicant management

Implement a recruiter-facing applicant management workspace using the actual recruiter application endpoints.

Potential functionality:

- List applicants for a recruiter-owned job.
- View applications across recruiter-owned jobs.
- Filter applicants by job.
- Filter by application status.
- Search applicants if supported.
- Open an applicant's details.
- Review submitted resume information.
- View cover letters if returned by the backend.
- View ATS matching information if available.
- Navigate between applicants.

Verify exactly what the backend returns.

For example, do not assume that an application response contains:

- Candidate name.
- Candidate email.
- Candidate phone number.
- Full resume file.
- Academic profile.
- Skills.
- ATS score.
- Application status history.

Display only information actually returned by the API or obtained through a separately verified endpoint that the recruiter is authorized to access.

Do not fabricate candidate information or enrich records with unrelated student data.

## 4.4 Applicant tracking and status management

Investigate the backend's application status management functionality.

Phase 7 established the student-facing status values:

- `applied`
- `under_review`
- `shortlisted`
- `interview`
- `accepted`
- `rejected`

These are known Phase 7 values, but do not assume that every transition is available to recruiters.

Inspect the backend before implementing recruiter actions.

If recruiter status-update endpoints exist, implement the exact supported operations.

Potential functionality:

- Move an application into review.
- Shortlist a candidate.
- Mark a candidate for interview.
- Accept an applicant.
- Reject an applicant.
- Display the current application status.
- Confirm important decisions before submission.

Important:

- Follow backend-defined status transitions.
- Do not introduce new status values.
- Do not assume recruiters can directly set every status.
- Do not fabricate status transition dates or activity history.
- Handle invalid transitions and conflict responses correctly.
- Invalidate relevant React Query caches after successful mutations.

If the backend does not expose status-update functionality, implement read-only applicant tracking and document the missing capability.

## 4.5 ATS and candidate evaluation

Investigate the existing backend ATS functionality and determine which recruiter-facing evaluation features are supported.

Phase 5 already includes the student-facing resume ATS scoring endpoint:

`POST /resume/ats-score`

Its request contract includes:

- `resume_text`
- `job_title`
- `job_description`
- `required_skills`

Its response includes backend-generated matching information such as:

- `overall_score`
- `tier`
- `breakdown`
- `matched_skills`
- `missing_skills`
- `strengths`
- `weaknesses`
- `recommendations`

Do not automatically assume this endpoint is intended for recruiter candidate evaluation.

Inspect its authentication, permissions, service behavior, and intended usage.

If a dedicated recruiter ATS endpoint exists, use it according to its actual contract.

If the existing ATS endpoint is authorized and appropriate for recruiter use, integrate it only after verifying that it can be used safely with recruiter-owned job and applicant data.

Potential recruiter-facing ATS functionality, only where supported:

- View candidate matching scores.
- View matched and missing skills.
- Compare candidate qualifications with job requirements.
- View candidate evaluation results.
- Filter or sort candidates by backend-provided scores.
- Open detailed evaluation results.

Do not create a new scoring algorithm in the frontend.

Do not calculate fake ATS scores.

Do not invent score thresholds or candidate rankings.

Do not present an AI-generated recommendation as an official hiring decision.

If no recruiter-specific ATS functionality exists, implement only the verified candidate information and document the limitation.

# 5. Suggested frontend organization

First inspect the existing project structure.

If suitable folders already exist, extend them rather than creating duplicates.

A possible organization is:

`src/features/recruiter/`

- `api/`
  - Recruiter API functions.
- `hooks/`
  - Query key factories.
  - React Query queries and mutations.
- `schemas/`
  - Zod schemas matching backend contracts.
- `components/`
  - Recruiter dashboard components.
  - Job management components.
  - Applicant list and detail components.
  - Applicant status controls.
  - ATS result components, if supported.
- `pages/`
  - Recruiter dashboard.
  - Recruiter jobs.
  - Create/edit job pages.
  - Applicant management.
  - Applicant details.

If ATS functionality is sufficiently separate, use:

`src/features/ats/`

However, avoid creating a separate feature folder if the ATS functionality is small and tightly integrated with recruiter applicant management.

This structure is a suggestion, not a requirement. Follow the established project conventions.

# 6. API integration requirements

All API requests must use the existing Axios client.

Do not create a separate Axios instance.

Follow the existing API patterns from Phases 2–7.

For each implemented endpoint:

1. Create the API function.
2. Define the appropriate query key.
3. Create the React Query hook or mutation.
4. Add Zod validation where request validation is required.
5. Integrate the API into the relevant page or component.
6. Handle loading, error, success, and empty states.
7. Invalidate the correct queries after mutations.

Use the existing API response handling.

The backend commonly returns successful responses through the existing response envelope. Inspect the current client to determine whether it already unwraps `response.data` and preserves metadata.

Do not add unnecessary response transformations.

### Validation

Zod schemas must accurately reflect backend Pydantic schemas.

Respect:

- String length limits.
- Required and optional fields.
- Nullable values.
- Numeric boundaries.
- Enum values.
- Array constraints.
- UUID requirements.
- `extra="forbid"` restrictions.

Do not send additional request properties that the backend rejects.

Do not silently change API field names.

### Error handling

Use the existing normalized error handling.

Handle relevant responses, including:

- `400` — invalid operation or business rule.
- `401` — unauthenticated.
- `403` — unauthorized role or resource access.
- `404` — missing resource.
- `409` — conflict.
- `422` — validation errors.
- `500` — server-side failure.

Map server-side field errors into React Hook Form using the existing `formErrors.js` utility where appropriate.

Use the existing toast provider for operation feedback.

# 7. Routing and role-based access

Inspect the existing authentication provider and `RequireRole` implementation.

The known project roles include:

- `student`
- `recruiter`
- `placement_officer`
- `hr_demo`
- `admin`

Do not assume all these roles can access recruiter functionality.

Inspect the actual backend role dependencies for every relevant endpoint.

Implement frontend guards using the exact verified permissions.

Potential routes, subject to backend functionality:

- `/app/recruiter/dashboard`
- `/app/recruiter/jobs`
- `/app/recruiter/jobs/new`
- `/app/recruiter/jobs/:jobId`
- `/app/recruiter/jobs/:jobId/edit`
- `/app/recruiter/jobs/:jobId/applicants`
- `/app/recruiter/applicants`
- `/app/recruiter/applicants/:applicationId`

Use existing routing conventions and avoid duplicate routes.

Add recruiter navigation items to `AppShell.jsx` only for features that have actually been implemented.

Keep student navigation and Phase 7 public job browsing intact.

Frontend guards improve the user experience but must never be treated as a replacement for backend authorization.

# 8. UI and UX requirements

Maintain the existing TalentIQ design system.

The interface should be:

- Modern.
- Professional.
- Clean.
- Minimal.
- Responsive.
- Consistent with existing pages.
- Easy for recruiters to navigate.

Do not redesign the entire application.

Do not introduce excessive gradients, glassmorphism, decorative animations, or generic AI-style visuals.

Reuse existing components wherever possible:

- `Button`
- `Card`
- `FormField`
- `Skeleton`
- `EmptyState`
- `ErrorState`
- `PageHeader`
- `StatusBadge`
- `ConfirmDialog`

Use Lucide React icons consistently.

### Required UI states

Every data-driven page must handle:

- Initial loading.
- Background fetching where appropriate.
- Empty results.
- API errors.
- Unauthorized access.
- Missing records.
- Successful mutations.
- Form validation errors.

### Tables and applicant lists

Applicant lists should remain usable on desktop and mobile.

Where appropriate, provide:

- Candidate or application identifier.
- Job title.
- Application date.
- Current status.
- Backend-provided ATS score, if available.
- A clear action to inspect the application.

Do not display fields that are not available from the API.

Use clear labels and readable status badges.

### Forms

Use React Hook Form and Zod.

Provide:

- Clear field labels.
- Validation messages.
- Submission loading states.
- Disabled submission while a mutation is pending.
- Confirmation for destructive or important actions.

Do not reset user-entered data unnecessarily after validation errors.

# 9. Security and data privacy

Recruiter functionality involves candidate information. Treat it carefully.

Mandatory requirements:

- Never access Supabase tables directly from frontend components.
- Never use `.from()` for direct database queries.
- Use the existing FastAPI endpoints.
- Never expose service-role keys or backend secrets.
- Never place candidate information in URL query strings.
- Never persist sensitive applicant or resume information in `localStorage`.
- Never persist sensitive applicant or resume information in `sessionStorage`.
- Never log full resumes, private candidate details, or authentication tokens.
- Never use `dangerouslySetInnerHTML` to render backend content.
- Never bypass backend authorization.
- Never expose another recruiter's applicants through frontend-side filtering alone.

The backend must remain the source of truth for resource ownership and permissions.

# 10. React Query and state management

Follow the existing feature-level query key conventions.

Use queries for server-owned data and mutations for server-side operations.

After successful mutations, invalidate the appropriate queries.

Examples of data that may require invalidation, depending on the actual implementation:

- Recruiter dashboard.
- Recruiter job listings.
- Recruiter job details.
- Job applicants.
- Applicant details.
- Application status summaries.
- ATS evaluation results.

Do not invalidate the entire application cache unnecessarily.

Avoid duplicating server state in React component state.

Use local state only for temporary UI concerns such as:

- Search input.
- Selected filters.
- Dialog visibility.
- Temporary form interactions.

# 11. Testing and verification

After implementation, perform the following checks.

### A. Backend contract verification

Confirm that every integrated endpoint matches the actual backend:

- Method.
- Path.
- Authentication.
- Roles.
- Request schema.
- Response schema.
- Error behavior.

### B. Zod validation tests

Test all newly created Phase 8 schemas.

Include:

- Valid requests.
- Missing required fields.
- Empty strings.
- Minimum and maximum lengths.
- Invalid enum values.
- Invalid numeric values.
- Nullable fields.
- Extra properties where the backend uses `extra="forbid"`.

### C. Helper tests

Test important frontend helper functions, such as:

- Response normalization.
- Applicant record extraction.
- Status formatting.
- Filtering and sorting helpers.
- Request payload mapping.

Only test helpers that actually exist.

### D. Static checks

Run:

`npx oxlint .`

Then run:

`npm run build`

Resolve all new Phase 8 errors and warnings without introducing unnecessary changes to existing features.

Inspect the available package scripts before running any additional test command.

### E. Backend TestClient checks

Where practical, use the existing FastAPI test environment to verify:

- Unauthenticated recruiter endpoints return the expected authorization response.
- Public endpoints remain accessible where intended.
- Relevant request validation behaves as expected.
- Resource access restrictions are enforced.

Do not modify backend code or database state to make tests pass.

### F. Live browser verification

If a connected runtime with valid test accounts is available, verify:

- Recruiter login.
- Recruiter dashboard rendering.
- Recruiter-owned job visibility.
- Job creation/editing where supported.
- Applicant listing.
- Applicant detail access.
- Supported application status changes.
- ATS evaluation where supported.
- Refresh behavior.
- Role restrictions.
- Error and empty states.

Do not claim live Supabase testing has passed unless it was actually performed.

If credentials or a connected authenticated runtime are unavailable, clearly report that live E2E testing remains pending.

# 12. Implementation tracker updates

The TalentIQ Implementation Tracker must be updated after Phase 8 implementation.

Do not replace the entire tracker.

Preserve all existing Phase 0–7 records and architecture decisions.

Update the Phase Overview table:

`8 | Recruiter workspace and ATS | Implemented (live authenticated Supabase E2E QA pending) | 2026-12-19`

Use the actual completion date if different.

Create a detailed Phase 8 section containing:

### Phase 8 Detailed Checklist

Use subphases that reflect the actual backend-supported implementation.

Potential organization:

- 8.1 Recruiter dashboard and summary.
- 8.2 Recruiter job management.
- 8.3 Applicant listing and filtering.
- 8.4 Applicant details and resume review.
- 8.5 Application status management.
- 8.6 ATS evaluation and candidate matching.
- 8.7 Routing, navigation and role access.
- 8.8 Integration testing and acceptance.

Do not mark unsupported subphases as complete.

If a feature is not supported by the backend, document it as a limitation rather than pretending it was implemented.

### Phase 8 Subphase Records

Document:

- Implemented features.
- Files created.
- Files modified.
- API endpoints integrated.
- Verified request contracts.
- Verified response contracts.
- Role permissions.
- Tests performed.
- Known issues.
- Remaining live E2E work.

### API Integration Record

Add all Phase 8 endpoints to the existing API Integration Record.

For each endpoint, record:

- Feature.
- HTTP method.
- Endpoint.
- Request contract verified.
- Response contract verified.
- Integrated.
- Tested.

Do not remove or rewrite existing endpoint records.

### Architecture Decisions

Record important Phase 8 decisions, including:

- Recruiter role access.
- Recruiter resource ownership.
- Job management behavior.
- Applicant data handling.
- Application status transition behavior.
- ATS integration behavior.
- React Query cache invalidation.
- Any backend limitations.

# 13. Completion criteria

Phase 8 can be marked as implemented only when:

- Backend endpoints have been inspected.
- API contracts have been verified.
- All implemented features use real backend integration.
- Recruiter role restrictions match backend permissions.
- Applicant data is handled safely.
- Forms match backend validation rules.
- Loading, empty, error, and success states are implemented.
- React Query cache invalidation works correctly.
- No existing Phase 0–7 functionality has been broken.
- `npx oxlint .` passes.
- `npm run build` passes.
- Relevant schema and helper assertions pass.
- The implementation tracker has been updated accurately.

Live authenticated Supabase E2E testing must remain explicitly pending if it cannot be performed.

Do not mark Phase 8 fully verified merely because the frontend builds successfully.

# 14. Final implementation report

After completing the implementation, provide a concise but detailed report containing:

1. Phase 8 features implemented.
2. Features not implemented and the exact backend limitation.
3. Backend endpoints integrated.
4. Verified roles and permissions.
5. Files created.
6. Files modified.
7. Validation schemas and helper tests added.
8. `oxlint` result.
9. `vite build` result.
10. Backend TestClient results, if performed.
11. Live browser E2E testing status.
12. Known issues and remaining work.
13. Confirmation that the implementation tracker was updated.
14. Commands to run and test the frontend.

# 15. Final instructions

Work directly inside the existing TalentIQ frontend project.

Do not create a second application or duplicate the existing architecture.

Do not rewrite completed phases.

Do not modify the backend.

Do not invent API functionality.

Do not use mock data as real recruiter or applicant information.

Do not claim tests passed unless they were actually executed.

**Start by inspecting the implementation tracker, frontend architecture, Phase 7 implementation, and actual recruiter-related backend source. Verify the endpoint contract matrix before writing implementation code. Then implement the backend-supported Phase 8 functionality in a structured manner and update the tracker with the actual results.**