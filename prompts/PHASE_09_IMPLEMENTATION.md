# TalentIQ — Phase 9 Implementation Prompt
## Talent Directory, Scheduler & Messaging

You are working on the TalentIQ frontend implementation. Your task is to implement **Phase 9: Talent Directory, Scheduler and Messaging** by following the existing frontend architecture, backend contracts, implementation tracker, and project conventions.

This is an existing project. Do not rebuild the application or introduce a separate architecture.

---

## 1. Mandatory Context Review

Before writing or modifying code, inspect:

1. The complete `Implementation Tracker`.
2. The frontend implementation specification.
3. The backend technical reference document, if available.
4. The actual FastAPI backend source code.
5. Existing frontend implementation from Phases 0–8.

Pay particular attention to:

- `src/app/App.jsx`
- `src/app/layouts/AppShell.jsx`
- `src/app/guards/RequireRole.jsx`
- `src/lib/api/client.js`
- `src/lib/api/errors.js`
- Existing feature API, hooks, schema and component patterns.
- Existing shared UI components and toast system.
- Existing authentication and role-handling implementation.

Phases 0–8 are already implemented and verified through static and contract testing. Preserve their existing functionality.

## 2. Strict Backend Inspection — No Assumptions

Before implementing Phase 9, inspect the backend source and identify all existing endpoints related to:

- Talent or student directory
- Candidate search and filtering
- Student profile visibility and consent
- Candidate profile details
- Interview scheduling
- Meeting or appointment management
- Recruiter and student availability
- Messaging and conversations
- Notifications related to messages or interviews

Inspect the relevant:

- FastAPI route files
- Pydantic request and response schemas
- Services
- Repositories
- Supabase database schema
- Authentication dependencies
- Role restrictions
- Ownership and access-control checks
- Existing notification implementation

Create an internal endpoint contract matrix before implementation.

For every relevant endpoint, record:

| Item | Required information |
|---|---|
| Method and path | Exact backend route |
| Authentication | Public or authenticated |
| Allowed roles | Exact backend role restrictions |
| Request | Exact fields, types and constraints |
| Response | Actual returned fields and structure |
| Ownership | Who can access or modify the resource |
| Errors | Relevant status codes and error codes |

**Important rules:**

- Do not invent endpoints, request fields, response fields, statuses or business rules.
- Do not assume that a messaging system or scheduling system exists.
- Do not assume that a recruiter can access every student's profile.
- Do not assume that a candidate's information is visible without checking backend consent and authorization rules.
- Do not implement frontend-only messaging or scheduling and present it as backend functionality.
- If a required capability has no backend endpoint, document it as unsupported. Do not modify the backend.

If the backend supports only part of a feature, implement only the supported functionality.

---

## 3. Phase 9 — Talent Directory

Implement a talent discovery workspace for permitted recruiter-side roles.

### 3.1 Talent Directory

If supported by the backend, implement:

- Candidate directory listing.
- Search using supported query parameters.
- Filtering using backend-supported fields.
- Sorting only where supported by the backend or performed safely on the returned dataset.
- Loading, error and empty states.
- Responsive candidate listing.

Display only actual backend-returned candidate information.

Potential fields such as name, university, degree, skills, CGPA, experience, verification status and readiness indicators must only appear when the API actually returns them and the current user is authorized to view them.

### 3.2 Candidate Profile

If a candidate-detail endpoint exists, implement:

- Candidate profile overview.
- Academic information.
- Skills and proficiency.
- Experience and projects.
- Relevant verified badges or assessments, if returned.
- Profile verification information, if permitted.
- Clear empty states for missing optional information.

Respect student consent and backend access-control restrictions.

Do not retrieve private candidate data using direct Supabase queries.

### 3.3 Candidate Discovery UX

Build a professional talent discovery experience with:

- Search input.
- Supported filters.
- Candidate cards or table, depending on the existing design system.
- Candidate detail navigation.
- Clear distinction between verified and unverified information, but only if the backend provides the required verification data.

Avoid fabricating candidate profiles, scores, skills or other information.

---

## 4. Phase 9 — Interview Scheduler

Inspect the backend carefully to determine whether scheduling functionality exists.

If supported, implement the actual available scheduling workflow, which may include:

- Viewing scheduled interviews.
- Creating an interview or appointment.
- Selecting a candidate.
- Selecting an available date and time.
- Entering the meeting or interview details.
- Viewing interview details.
- Updating or cancelling an appointment, only if supported.
- Displaying interview status using exact backend values.
- Displaying relevant notifications.

### Scheduling Rules

- Follow the exact backend request schema.
- Respect date and time formats.
- Handle timezone conversion carefully.
- Do not assume the backend supports recurring events.
- Do not invent calendar integrations.
- Do not assume meeting links can be generated.
- Do not invent interview status transitions.
- Prevent duplicate submissions while a request is in progress.
- Require confirmation before destructive actions.

If no scheduling endpoints exist, do not create a fake calendar or store appointments in local storage. Document the missing backend capability in the completion report.

---

## 5. Phase 9 — Messaging

Inspect the backend to establish whether a real messaging system is available.

If supported, implement the available features, potentially including:

- Conversation list.
- Conversation detail.
- Message history.
- Sending messages.
- Unread indicators.
- Message timestamps.
- Empty conversation states.
- Loading and error states.

### Messaging Rules

- Use only actual backend endpoints.
- Follow the exact message request and response schemas.
- Enforce the backend's conversation ownership and participant restrictions.
- Do not allow users to access conversations they are not authorized to view.
- Do not invent real-time functionality.
- Do not introduce WebSockets or polling unless the backend supports the required mechanism.
- Do not store sensitive message content in URLs, local storage or session storage.
- Do not log private message content.
- Do not fabricate read receipts, delivery status or online indicators.

If the backend supports sending messages but not retrieving history, implement only the supported functionality and clearly document the limitation.

---

## 6. Frontend Architecture

Use the existing project architecture.

Create feature folders only where needed. A possible organization is:

`src/features/talent/`
- `api/`
- `hooks/`
- `schemas/`
- `components/`
- `pages/`

`src/features/scheduling/`
- `api/`
- `hooks/`
- `schemas/`
- `components/`
- `pages/`

`src/features/messaging/`
- `api/`
- `hooks/`
- `schemas/`
- `components/`
- `pages/`

Adjust this structure if the existing project conventions suggest a better organization.

### API Integration

- Use the existing Axios client in `src/lib/api/client.js`.
- Do not create a second Axios client.
- Use TanStack Query v5 for server state.
- Create feature-specific query key factories.
- Implement mutations with correct cache invalidation.
- Use existing API error normalization.
- Preserve API response envelopes and metadata correctly.
- Use Zod schemas that match actual Pydantic constraints.
- Use React Hook Form for forms where appropriate.

Never call Supabase tables directly from frontend components or feature services.

### Routing and Permissions

Integrate routes into the existing React Router configuration.

Use the backend-resolved role from `AuthProvider` and the existing `RequireRole` component.

Potential recruiter-side roles include:

- `recruiter`
- `placement_officer`
- `hr_demo`
- `admin`

However, verify the exact permissions for each endpoint before assigning route access.

Student-facing scheduling or messaging pages must only be added if the backend supports those workflows and the student role is authorized.

Update `AppShell.jsx` navigation without breaking existing navigation.

Do not rely on frontend guards as a replacement for backend authorization.

---

## 7. UI and Design Requirements

Maintain the existing TalentIQ visual identity.

The interface should be:

- Modern and professional.
- Minimal and clean.
- Responsive on desktop, tablet and mobile.
- Consistent with the existing dashboard and shared components.
- Easy to understand for students, recruiters and placement officers.

Reuse existing components:

- `Button`
- `Card`
- `FormField`
- `Skeleton`
- `EmptyState`
- `ErrorState`
- `PageHeader`
- `StatusBadge`
- `ConfirmDialog`

Use Lucide React icons already installed in the project.

Avoid:

- Unnecessary gradients.
- Excessive glassmorphism.
- Generic AI-looking visual effects.
- Decorative elements that reduce usability.
- Adding unnecessary UI libraries.

All pages must include appropriate loading, error, empty and success states.

---

## 8. Privacy and Security Requirements

This phase handles potentially sensitive student and communication data.

Strictly follow these rules:

- Never bypass backend authorization.
- Never expose private candidate information beyond permitted API responses.
- Never use direct Supabase database queries.
- Never place private student data or message content in URLs.
- Never store sensitive data in `localStorage` or `sessionStorage`.
- Never log sensitive candidate or message information.
- Never use `dangerouslySetInnerHTML`.
- Validate all user-submitted data.
- Handle 401, 403, 404, 409 and 422 errors appropriately.
- Do not fabricate data to fill empty UI sections.

---

## 9. Testing and Verification

After implementation, perform the following checks.

### Contract Verification

- Compare every integrated endpoint against FastAPI source and OpenAPI.
- Verify request and response fields.
- Verify allowed roles.
- Verify ownership restrictions.
- Verify error handling.
- Verify Zod schemas against Pydantic constraints.

### Frontend Verification

Run:

`npx oxlint .`

`npm run build`

Add focused tests for:

- Search and filter helpers.
- Zod validation.
- Payload transformation.
- Date/time formatting.
- Query key factories where useful.
- Error handling.
- Any selection or scheduling logic.

### Backend TestClient Verification

Where practical, use FastAPI TestClient to verify:

- Protected endpoints return 401 without authentication.
- Unauthorized roles receive 403.
- Valid public endpoints return expected responses.
- Request validation rejects invalid payloads.

Do not modify backend code to make frontend tests pass.

### Static Safety Check

Verify that the newly created Phase 9 files do not introduce:

- `.from(` direct Supabase calls.
- `localStorage` or `sessionStorage` for sensitive data.
- `dangerouslySetInnerHTML`.
- Mock data presented as real backend data.

Live authenticated Supabase E2E testing must be reported separately if it cannot be performed in the current environment.

---

## 10. Implementation Tracker Update

After implementation, update the existing Implementation Tracker.

Add:

### Phase 9 — Talent Directory, Scheduler and Messaging

Record:

- Actual features implemented.
- Exact files created.
- Exact files modified.
- API endpoints integrated.
- Request and response contracts verified.
- Role permissions verified.
- Tests performed.
- Known backend limitations.
- Remaining live E2E testing.

Use subphases such as:

- 9.1 Backend contract inspection and access-control verification.
- 9.2 Talent directory and candidate discovery.
- 9.3 Candidate profile details.
- 9.4 Interview scheduling.
- 9.5 Messaging and conversations.
- 9.6 Routing, navigation and role access.
- 9.7 Integration testing and acceptance.

Adapt these subphases to the actual backend capabilities.

Only mark a subphase complete when its implementation and relevant verification have been performed.

Update the Phase Overview to show the real implementation status. Do not mark live E2E as completed unless it has actually been tested.

---

## 11. Final Completion Report

When finished, provide a concise but complete report containing:

1. Features implemented.
2. Features not implemented because backend support is missing.
3. Exact API endpoints integrated.
4. Roles and permissions verified.
5. Files created and modified.
6. Tests executed and their results.
7. Build and lint status.
8. Known limitations.
9. Remaining live Supabase E2E tests.
10. Confirmation that Phases 0–8 remain functional.

---

## Final Instructions

Work directly in the existing TalentIQ frontend project.

Do not rebuild existing features.

Do not change the backend.

Do not invent APIs or business logic.

Do not introduce mock data as production functionality.

Inspect first, establish the real backend contracts, then implement the supported Phase 9 functionality in a controlled manner.

Prioritize correctness, security, maintainability and consistency with the existing application over implementing unsupported features.