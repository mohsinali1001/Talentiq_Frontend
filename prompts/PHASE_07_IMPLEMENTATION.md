# TalentIQ — Phase 7 Implementation Prompt
## Public Job Board and Student Applications

You are working on the TalentIQ frontend project as a senior React frontend engineer. Your task is to implement **Phase 7: Public Job Board and Student Applications** using the existing frontend architecture and the supplied FastAPI backend.

The implementation must be production-oriented, responsive, maintainable, and strictly aligned with the existing backend API contracts.

Do not start coding immediately. First inspect the project, its implementation tracker, existing frontend patterns, and the actual backend contracts. Then implement Phase 7 completely.

---

# 1. Project Context

**Project:** TalentIQ

**Frontend stack:**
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

**Backend stack:**
- Python
- FastAPI
- Supabase PostgreSQL
- Supabase Auth

**API base URL:**

`http://127.0.0.1:8000/api/v1`

**Development environment:** Antigravity with Hydrogen 4.

The backend already exists and must remain unchanged.

## Current project status

- Phase 0: Foundation and API setup — Completed.
- Phase 1: Authentication and application shell — Completed.
- Phase 2: Profile, academic profile, skills and verification — Implemented.
- Phase 3: Dashboard and career path — Implemented.
- Phase 4: ML predictions — Implemented.
- Phase 5: Resume studio and AI coach — Implemented.
- Phase 6: Skill assessments, verified badges and mock interviews — Implemented.

Phase 6 has passed its documented static and contract verification. Its remaining live authenticated Supabase E2E checks are tracked separately.

**Your responsibility is Phase 7 only.**

---

# 2. Mandatory Instructions

These instructions must be followed throughout implementation.

## 2.1 Do not modify the backend

This is a frontend-only implementation task.

Never modify:
- FastAPI route files.
- Backend services or repositories.
- Pydantic schemas.
- Database tables or SQL migrations.
- Supabase configuration.
- Backend authentication logic.
- Backend environment variables.
- Backend business logic.

Do not introduce a backend change to make a frontend feature easier.

If you discover a backend issue or missing capability, document it in the implementation report and tracker. Do not silently work around it or change backend behavior.

## 2.2 Inspect before implementing

Before creating or modifying files:

1. Read the complete TalentIQ implementation tracker.
2. Read the frontend implementation specification.
3. Read the backend technical reference.
4. Inspect the existing frontend project structure.
5. Inspect the completed Phase 5 and Phase 6 implementations.
6. Inspect the existing routing and navigation architecture.
7. Inspect the API client, error normalization, authentication provider, role guard, UI components, and query conventions.
8. Inspect the actual FastAPI job routes and Pydantic request schemas.

The implementation tracker is the source of truth for completed work and existing architecture decisions.

Do not recreate components or utilities that already exist.

## 2.3 Backend contracts are authoritative

Never invent:
- API endpoints.
- Request properties.
- Response properties.
- Query parameters.
- Enum values.
- Application statuses.
- Job statuses.
- Validation constraints.
- Company information.
- Salary information.
- Job descriptions.
- Application timeline events.

Inspect the actual backend implementation and OpenAPI documentation before finalizing API integration.

If a response field is not documented, inspect its route handler and service implementation.

If the contract remains ambiguous, stop the affected implementation and report the ambiguity rather than guessing.

## 2.4 Preserve existing architecture

Use the existing feature-based architecture.

Follow the patterns already established in:
- `src/features/resume/`
- `src/features/coach/`
- `src/features/assessments/`
- `src/features/interviews/`
- `src/features/profile/`
- `src/features/predictions/`

Reuse the existing:
- Axios API client.
- Authentication provider.
- React Router configuration.
- TanStack Query setup.
- Zod and React Hook Form patterns.
- Toast notifications.
- Shared UI components.
- Error normalization.
- Page layouts.
- Loading and error states.

Do not introduce TypeScript.

Do not install new dependencies unless an actual technical requirement makes them necessary.

---

# 3. Phase 7 Scope

Implement the following features:

1. Public job board.
2. Job search and filtering.
3. Job details.
4. Save and unsave jobs.
5. Student job application form.
6. Saved jobs page.
7. My applications page.
8. Application status tracking.
9. Routing, navigation and role-aware access.
10. API integration, validation and acceptance testing.

The implementation must cover the student-facing job discovery and application lifecycle.

**Do not implement Phase 8 features.**

Phase 8 will handle recruiter workspace functionality, company profile management, job creation/editing, AI job description generation, applicant pipeline, ranking, candidate comparison, bulk status updates and recruiter CSV exports.

Do not build those features during this phase.

---

# 4. Phase 7 Backend API Contracts

The frontend implementation specification identifies the following endpoints for Phase 7.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/jobs` | Public | Job listing and filtering |
| GET | `/jobs/{job_id}` | Public | Job details |
| POST | `/jobs/{job_id}/save` | student, admin | Save a job |
| DELETE | `/jobs/{job_id}/save` | student, admin | Unsave a job |
| POST | `/jobs/{job_id}/apply` | student, admin | Apply for a job |
| GET | `/jobs/saved/me` | student, admin | Retrieve saved jobs |
| GET | `/jobs/applications/me` | student, admin | Retrieve personal applications |

These are the Phase 7 endpoints. Do not integrate recruiter-only endpoints from Phase 8.

Before implementation, verify every endpoint against:
- Actual FastAPI route implementation.
- Corresponding Pydantic request model.
- Service and repository response structure.
- Current runtime OpenAPI documentation.

## 4.1 Public job listing

**Endpoint:**

`GET /jobs`

Supported filters:

- `q`
- `job_type`
- `remote_type`

Implement:
- Job listing.
- Search by supported query.
- Job type filter.
- Remote type filter.
- Clear filters.
- Loading state.
- Empty state.
- Error state.
- Responsive job cards.

The backend specification identifies these job types:

- `full_time`
- `part_time`
- `internship`
- `contract`

Remote types:

- `remote`
- `hybrid`
- `onsite`

Use these exact values in API requests. Human-readable labels may be displayed in the UI.

Do not send unsupported query parameters.

Do not assume pagination exists. Inspect the actual endpoint response and implement pagination only if the backend supports it.

## 4.2 Job details

**Endpoint:**

`GET /jobs/{job_id}`

Implement a dedicated job detail page.

Display only fields actually returned by the backend.

Potential display sections, subject to verified response fields:

- Job title.
- Company name.
- Job location.
- Job type.
- Remote type.
- Salary information.
- Job description.
- Required skills.
- Experience requirements.
- Job status.
- Posted date.
- Application-related information.

Do not display a section if the backend does not return the relevant information.

The job detail page must support:
- Save/unsave action for authorized users.
- Apply action for authorized users.
- Clear sign-in prompt for unauthenticated visitors who attempt a protected action.
- Loading, error and not-found states.

## 4.3 Save a job

**Endpoint:**

`POST /jobs/{job_id}/save`

Access:
- student
- admin

Implement a save/unsave interaction.

Requirements:
- Save a job from the listing card.
- Save a job from its detail page.
- Update the UI after a successful response.
- Prevent duplicate clicks while the mutation is pending.
- Display success or error feedback.
- Invalidate the appropriate saved-job and job-related queries.
- Handle API conflicts without pretending the operation succeeded.

Do not assume that the backend returns a particular response shape. Inspect the actual implementation.

## 4.4 Unsave a job

**Endpoint:**

`DELETE /jobs/{job_id}/save`

Requirements:
- Remove a saved job from the saved jobs page.
- Update the corresponding job card state.
- Update the relevant query caches.
- Display appropriate feedback.
- Handle already-removed or conflicting records according to actual backend behavior.

Do not implement browser-only persistence as a replacement for backend saving.

## 4.5 Apply for a job

**Endpoint:**

`POST /jobs/{job_id}/apply`

Request model:

`JobApplyRequest`

This is a critical part of Phase 7.

Before building the form, inspect the complete `JobApplyRequest` Pydantic model.

Determine:
- Required fields.
- Optional fields.
- Field types.
- Minimum and maximum lengths.
- Enum restrictions.
- Whether resume information is accepted.
- Whether a cover letter or additional information is supported.
- Whether any fields have default values.

Build the application form strictly around that request model.

**Important:** Do not assume that this endpoint accepts a PDF resume upload. Do not send resume files or additional fields unless the backend schema explicitly supports them.

Use:
- React Hook Form.
- Zod.
- Existing shared form components.
- Existing API error handling.

Application submission requirements:
- Show the job title and relevant job information before submission.
- Validate all fields before sending the request.
- Show a review/confirmation step if appropriate.
- Disable submission while the request is processing.
- Prevent accidental duplicate submissions.
- Show a clear success state.
- Handle duplicate applications and other backend conflicts.
- Preserve the backend error message where appropriate.
- Invalidate the personal applications query after successful submission.
- Update the job detail action state only when the backend confirms success.

Do not claim that an application was submitted until the API confirms it.

## 4.6 Saved jobs

**Endpoint:**

`GET /jobs/saved/me`

Create a dedicated saved jobs page.

Requirements:
- Fetch saved jobs from the backend.
- Display the saved jobs using reusable job cards.
- Provide an unsave action.
- Provide a link to the job detail page.
- Show an appropriate empty state.
- Handle loading, errors and expired authentication.
- Refresh the saved jobs list after save/unsave operations.

Do not maintain saved jobs exclusively in React state.

The backend must remain the source of truth.

## 4.7 My applications

**Endpoint:**

`GET /jobs/applications/me`

Create a dedicated personal applications page.

Requirements:
- Fetch the authenticated user's applications.
- Display the associated job information when returned.
- Display the application status.
- Display relevant dates when returned.
- Provide navigation to the corresponding job detail page when possible.
- Handle empty, loading, error and unauthorized states.

Use backend-returned application IDs and job IDs.

Never expose another user's applications through client-side ID manipulation.

---

# 5. Application Status Tracking

The frontend specification identifies these application status values:

- `applied`
- `under_review`
- `shortlisted`
- `interview`
- `accepted`
- `rejected`

Use the exact backend values.

Create a reusable status presentation component.

Example UI labels:

| Backend value | Suggested UI label |
|---|---|
| `applied` | Applied |
| `under_review` | Under Review |
| `shortlisted` | Shortlisted |
| `interview` | Interview |
| `accepted` | Accepted |
| `rejected` | Rejected |

These are presentation labels only. The backend values must remain unchanged.

## Status timeline

Create a clean application status tracking interface.

However, inspect the actual `GET /jobs/applications/me` response before deciding how to implement it.

If the backend only returns the current status, display a current-status progress component rather than fabricating historical status changes.

Do not invent:
- Status transition dates.
- Recruiter actions.
- Interview dates.
- Approval events.
- Rejection reasons.
- Historical status records.

If the backend provides actual status history, render that history accurately.

If it does not, clearly communicate the current application status.

---

# 6. Frontend Architecture

Keep the implementation feature-based.

First inspect whether the following folders already exist. Reuse them instead of recreating them.

Suggested architecture:

`src/features/jobs/`

Possible structure:

- `api/`
  - `jobs.api.js`
- `hooks/`
  - `jobsKeys.js`
  - `useJobs.js`
- `schemas/`
  - `jobs.schema.js`
- `components/`
  - `JobCard.jsx`
  - `JobFilters.jsx`
  - `JobSearchBar.jsx`
  - `JobDetailsView.jsx`
  - `JobApplicationForm.jsx`
  - `JobApplicationStatus.jsx`
  - `JobSaveButton.jsx`
  - `SavedJobsList.jsx`
  - `MyApplicationsList.jsx`
- `pages/`
  - `JobBoardPage.jsx`
  - `JobDetailsPage.jsx`
  - `SavedJobsPage.jsx`
  - `MyApplicationsPage.jsx`

This is a suggested structure, not a requirement to create every file. Create only the files that are actually needed.

Do not create unnecessary abstractions.

## API layer

All job-related API calls must be centralized in the feature API module.

Use the existing Axios client from:

`src/lib/api/client.js`

Do not create a second Axios instance.

Use the existing response envelope handling and error normalization.

Keep API functions focused and reusable.

## Query keys

Create a feature-scoped query key factory.

Suggested query groups:

- Job listing queries.
- Individual job detail queries.
- Saved jobs query.
- Personal applications query.

Follow the existing query-key naming conventions.

## TanStack Query hooks

Create reusable hooks for:

- Fetching jobs.
- Fetching job details.
- Saving jobs.
- Unsaving jobs.
- Applying for jobs.
- Fetching saved jobs.
- Fetching personal applications.

Use mutations for write operations.

Invalidate or update the correct caches after successful mutations.

Avoid unnecessary refetching.

---

# 7. Routing and Navigation

Inspect the existing router before adding routes.

Use the existing application routing conventions.

Suggested route structure:

**Public routes:**

- `/jobs`
- `/jobs/:jobId`

These pages should work without an authenticated session because the backend exposes the listing and detail endpoints publicly.

**Authenticated student routes:**

- `/app/jobs/saved`
- `/app/jobs/applications`

Use the existing `RequireRole` guard.

The backend allows `student` and `admin` on the saved jobs and personal applications endpoints. Follow the exact existing project policy for admin access and navigation.

Do not make a frontend role guard the only authorization mechanism. FastAPI remains authoritative.

## Navigation

Update the existing application sidebar or navigation structure.

Add appropriate links for:
- Browse Jobs.
- Saved Jobs.
- My Applications.

Use the existing Lucide React icon library.

Keep navigation consistent with the current AppShell design.

Do not redesign the entire sidebar or application shell.

---

# 8. Public and Authenticated User Experience

The public job board must be usable by visitors who are not logged in.

Unauthenticated visitors should be able to:
- Browse jobs.
- Search jobs.
- Filter jobs.
- Open job details.

When an unauthenticated visitor tries to save a job or apply:
- Do not call the protected endpoint without a valid session.
- Show a clear sign-in prompt.
- Redirect to the existing login route using the project's established authentication flow.
- Preserve the intended destination if the existing router supports this safely.

After authentication, allow the user to continue to the intended job action where practical.

Do not duplicate the authentication system.

---

# 9. UI and Design Requirements

Maintain the existing TalentIQ design system.

The interface should be:
- Modern.
- Minimal.
- Professional.
- Clean.
- Responsive.
- Easy to navigate.
- Consistent with the existing dashboard and Phase 5/6 pages.

Avoid:
- Generic AI-generated dashboard styling.
- Excessive gradients.
- Excessive glassmorphism.
- Unnecessary animations.
- Oversized decorative elements.
- Crowded job cards.
- Too many colors.
- Fake statistics.
- Decorative information that has no backend source.

## Job board layout

Build a clear job discovery experience.

Recommended layout:
- Page heading and short description.
- Search bar.
- Filter controls.
- Job result count only if the API provides enough information to calculate it accurately.
- Job cards.
- Loading skeletons.
- Empty state.
- Error state.

Each job card should show only available backend data.

Keep cards compact and readable.

## Job details layout

Use a clear information hierarchy:
- Job title.
- Company information.
- Location and work arrangement.
- Job description.
- Requirements and skills if returned.
- Other verified job details.
- Save and apply actions.

Keep the primary application action easy to locate.

## Application pages

Use a clear and readable layout for:
- Saved jobs.
- Personal applications.
- Current application statuses.

Make the pages responsive for mobile, tablet and desktop.

Reuse existing UI components wherever possible.

---

# 10. Validation and Error Handling

Use Zod schemas that accurately mirror the Pydantic request models.

Do not introduce stricter or looser rules without justification.

Handle the following API cases:

- `401`: Authentication required or session expired.
- `403`: User does not have permission.
- `404`: Job or resource not found.
- `409`: Duplicate application or other conflict.
- `422`: Backend validation failure.
- `500`: Internal server error.
- `503`: Service unavailable.

Use the existing normalized error structure.

Use the existing form error mapping utility:

`src/lib/utils/formErrors.js`

Do not create another error normalization system.

Show useful messages to users without exposing stack traces or internal backend details.

---

# 11. Privacy and Security

Follow the existing TalentIQ privacy and security decisions.

Mandatory rules:

- Do not call Supabase database tables directly from frontend components.
- Do not use the Supabase service-role key in browser code.
- Do not store access tokens manually.
- Do not store application data in `localStorage` as a replacement for backend persistence.
- Do not put private application information in URL query parameters.
- Do not log application form contents or sensitive user information.
- Do not render backend content using `dangerouslySetInnerHTML`.
- Do not expose recruiter-only application information.
- Do not assume a student can access another student's records.
- Do not bypass FastAPI authorization.

Use the existing authenticated API client.

---

# 12. Testing and Verification

Do not mark Phase 7 complete merely because the pages render.

Perform actual implementation and verification.

## 12.1 Contract verification

Verify:
- All seven Phase 7 endpoints.
- HTTP methods.
- Path parameters.
- Query parameters.
- Request body schemas.
- Response structures.
- Authentication requirements.
- Role restrictions.
- Status enums.
- Conflict behavior.

Record the findings.

## 12.2 Validation testing

Test:
- Job search query handling.
- Job type filters.
- Remote type filters.
- Application form required fields.
- Application form boundaries.
- Invalid request prevention.
- Correct request payload generation.
- Status mapping.
- API conflict handling.

## 12.3 Integration testing

Verify:
- Public job listing loads.
- Job search works.
- Filters work.
- Job details load.
- Save operation works.
- Unsave operation works.
- Saved jobs load.
- Application submission works.
- Duplicate application conflicts are handled.
- My applications loads.
- Application status renders correctly.
- Query invalidation works after mutations.

## 12.4 Role and authentication testing

Verify:
- Public job listing works without authentication.
- Public job details work without authentication.
- Unauthenticated save attempts require login.
- Unauthenticated apply attempts require login.
- Student routes are protected.
- Unauthorized roles receive the appropriate access-denied behavior.
- Backend authorization remains authoritative.

## 12.5 Responsive testing

Inspect:
- Desktop layout.
- Tablet layout.
- Mobile layout.

Check:
- Job cards.
- Search and filters.
- Job details.
- Application form.
- Saved jobs.
- My applications.

## 12.6 Build and lint

Inspect available package scripts first.

Run the existing project checks, including:

`npx oxlint .`

`npm run build`

Run any existing relevant tests.

Do not claim tests passed unless you actually executed them and observed successful results.

If a test cannot run because the backend, Supabase connection or authenticated browser session is unavailable, document that limitation accurately.

---

# 13. Implementation Tracker Update

The implementation tracker must be updated after implementation.

Do not overwrite previous phase records.

Update the Phase Overview table:

| Phase | Name | Expected status |
|---|---|---|
| 7 | Job board and applications | Implemented (live authenticated E2E QA pending, if applicable) |

Use the actual verification results to determine the status.

Add a detailed **Phase 7 Detailed Checklist**.

Suggested checklist:

- [ ] 7.1 Public job listing and API integration.
- [ ] 7.2 Job search and supported filters.
- [ ] 7.3 Job detail page.
- [ ] 7.4 Save and unsave jobs.
- [ ] 7.5 Job application form and submission.
- [ ] 7.6 Saved jobs page.
- [ ] 7.7 My applications page.
- [ ] 7.8 Application status tracking.
- [ ] 7.9 Routing, navigation and role access.
- [ ] 7.10 Integration testing and acceptance.

Mark each item complete only after its implementation and verification have actually passed.

Add a Phase 7 Subphase Records section containing:

1. Features implemented.
2. Files created.
3. Files modified.
4. API endpoints integrated.
5. Request contracts verified.
6. Response contracts verified.
7. Role permissions verified.
8. Tests performed.
9. Known issues and remaining work.

## API Integration Record

Add all seven Phase 7 endpoints to the existing API Integration Record.

Record:
- Feature.
- Method.
- Endpoint.
- Contract verified.
- Integrated.
- Tested.

Do not remove or rewrite previous API records.

## Architecture Decisions

Add relevant Phase 7 decisions, including:
- Public job browsing and authentication behavior.
- Job filter mapping.
- Save/unsave cache invalidation.
- Application submission and conflict handling.
- Application status rendering.
- Any limitations discovered in the backend response.

Keep these decisions factual.

---

# 14. Final Implementation Report

After completing Phase 7, provide a concise but detailed report.

Use this structure:

## Phase 7 Implementation Report

### 1. Completed Features
List every implemented feature.

### 2. API Integration
List all seven endpoints and their integration status.

### 3. Files Created
List the exact files created.

### 4. Files Modified
List the exact existing files modified.

### 5. Backend Contract Verification
Explain which route handlers, schemas and response structures were inspected.

### 6. Testing Results
Report:
- `oxlint` result.
- Build result.
- Schema validation results.
- Integration test results.
- Live authenticated E2E status.

### 7. Known Issues
List any remaining issues honestly.

### 8. Tracker Update
Confirm which tracker sections were updated.

### 9. Run Instructions
Provide the exact commands required to run the frontend and test the implemented features.

---

# 15. Final Restrictions

1. Do not modify backend files.
2. Do not implement Phase 8 functionality.
3. Do not invent job or application data.
4. Do not invent application status history.
5. Do not assume resume upload is supported by `JobApplyRequest`.
6. Do not invent API response properties.
7. Do not duplicate existing shared components.
8. Do not introduce unnecessary dependencies.
9. Do not break Phases 0–6.
10. Do not mark features complete without verification.
11. Do not remove existing tracker information.
12. Do not use mock data as if it came from the backend.

**Begin by inspecting the tracker, frontend implementation specification, backend technical reference, existing Phase 5/6 patterns and actual job-related backend contracts. Then implement Phase 7 completely, verify it, and update the tracker.**