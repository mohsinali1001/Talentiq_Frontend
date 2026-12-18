# TALENTIQ — PHASE 02 IMPLEMENTATION
## Profile, Academic Profile, Skills & University Verification

You are working as the frontend implementation agent for TalentIQ, an AI-powered career readiness and talent intelligence platform.

Your task is to implement **Phase 2 completely** using the existing frontend architecture and the already implemented FastAPI backend.

You are working inside the existing `TALENTIQ_Frontend` repository.

The project owner has provided two reference documents in the `Main references` directory:

1. `TalentIQ_Frontend_Implementation_Specification.docx`
2. `TalentIQ_Backend_Technical_Reference_for_Claude.md` (or its DOCX counterpart, if that is the available version).

You MUST read both documents before implementation.

---

# 1. PROJECT CONTEXT

### Existing technology stack

Frontend:
- React
- Vite
- JavaScript
- Tailwind CSS v4
- React Router
- TanStack Query
- Axios
- Supabase JavaScript client for authentication
- React Hook Form
- Zod
- Lucide React

Backend:
- Python
- FastAPI
- Supabase PostgreSQL
- Supabase Auth

Backend API base URL:

`http://127.0.0.1:8000/api/v1`

### Important existing implementation

Phase 0 and Phase 1 have already been implemented.

The existing frontend includes:
- Vite configuration
- Tailwind CSS configuration
- API client
- Axios authentication token injection
- API response handling
- API error normalization
- Supabase client
- AuthProvider
- Login
- Registration
- Forgot password
- Authentication guards
- React Router
- Initial dashboard
- Feature-based folder structure

Do not recreate these features.

Inspect the existing code before creating or modifying anything.

### Existing feature architecture

The project already contains feature directories such as:

`src/features/profile/`

`src/features/skills/`

`src/features/verification/`

Use these existing directories and extend them.

Do not create duplicate feature folders.

---

# 2. NON-NEGOTIABLE RULES

These rules must be followed throughout Phase 2.

### Rule 1 — No backend modifications

The backend is already implemented.

You are strictly responsible for frontend implementation.

DO NOT:
- Modify FastAPI source code.
- Modify backend Pydantic schemas.
- Modify backend API routes.
- Modify Supabase database schemas.
- Modify SQL migrations.
- Modify backend authentication.
- Modify backend business logic.
- Modify backend environment variables.
- Introduce new backend endpoints.
- Suggest changing backend behavior to accommodate frontend assumptions.

If an API limitation is discovered, document it as a backend integration gap. Do not attempt to solve it by modifying the backend.

### Rule 2 — Existing APIs are the source of truth

Use only endpoints that actually exist.

Never invent:
- API routes.
- Request properties.
- Response properties.
- Enum values.
- Database fields.
- Verification statuses.
- Skill categories.
- IDs.

Inspect the backend technical reference, actual API implementation where available, and running Swagger documentation.

### Rule 3 — No direct Supabase database operations

The frontend must never directly query or modify application tables through Supabase JS.

All application data must go through the FastAPI backend.

Supabase JS is used for authentication/session management only.

### Rule 4 — Preserve existing architecture

Do not rewrite working Phase 0 or Phase 1 code.

Reuse:
- Existing API client.
- Existing AuthProvider.
- Existing React Router configuration.
- Existing TanStack Query provider.
- Existing shared components.
- Existing styling system.

Do not introduce another HTTP client or another authentication system.

### Rule 5 — Do not use fake data

Never use:
- Hardcoded profile information.
- Demo academic records.
- Fake skills.
- Fake verification requests.
- Fake verification approval statuses.
- Static dashboard statistics.

If an API returns no records, display a proper empty state.

### Rule 6 — Keep implementation clean

Use:
- Feature-based architecture.
- Reusable components.
- Feature-specific API services.
- TanStack Query hooks.
- React Hook Form and Zod where appropriate.
- Clear error handling.
- Responsive layouts.

Avoid giant components, unnecessary abstractions, duplicated API functions, and unnecessary dependencies.

---

# 3. FIRST TASK — INSPECT THE EXISTING PROJECT

Before writing code:

1. Inspect the entire `src` structure.
2. Inspect `package.json`.
3. Inspect `src/app/App.jsx`.
4. Inspect `src/main.jsx`.
5. Inspect `src/app/providers/AuthProvider.jsx`.
6. Inspect the API client.
7. Inspect the API response utilities.
8. Inspect the authentication guards.
9. Inspect the current dashboard and application shell.
10. Inspect the existing profile, skills, and verification folders.
11. Inspect the existing design system and shared components.

Read both reference documents.

Build an internal understanding of:
- Existing imports.
- Existing aliases.
- Route structure.
- Authenticated user object.
- Backend profile object.
- API response format.
- Error response format.
- Existing Tailwind conventions.

Do not replace working code simply because you prefer a different implementation.

---

# 4. API CONTRACT VERIFICATION

Before implementing each feature, verify the corresponding API contract.

The following endpoints belong to Phase 2.

## Personal profile

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/me` | Retrieve current user's personal profile |
| PATCH | `/me` | Update current user's personal profile |

## Academic profile

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/me/student-profile` | Retrieve academic profile |
| PUT | `/me/student-profile` | Create or replace academic profile |

## Skills

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/skills` | Retrieve available skills catalogue |
| GET | `/me/skills` | Retrieve current user's selected skills |
| PUT | `/me/skills` | Replace current user's complete skill selection |

## University verification

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/university/verify-request` | Submit verification request |
| GET | `/university/verify-request/me` | Retrieve current user's verification status |
| GET | `/university/verifications` | Retrieve verification review queue |
| POST | `/university/verifications/{student_id}/review` | Approve or reject verification |

All paths above are relative to `/api/v1`.

The backend reference identifies the roles permitted to use each endpoint. Follow those permissions exactly.

### Authentication requirement

All protected API requests must use the existing Axios client.

The existing API client should attach:

`Authorization: Bearer <Supabase access token>`

Do not manually retrieve or hardcode access tokens inside individual feature components.

### Important: Swagger 401 issue

A previous manual test of `GET /api/v1/me` returned:

`Authorization Bearer token required.`

This happened because Swagger was executed without authentication.

This does not establish that the endpoint is broken.

For protected endpoint testing:
- Use the authenticated frontend session.
- Alternatively, use Swagger's Authorize feature with a valid Supabase access token.
- Never use the anon key as the Bearer token.
- Never expose tokens in source code, logs, screenshots, or documentation.

### Response handling

The backend generally returns:

`{ success: true, data: ..., meta: ... }`

The existing API response utility already handles the response envelope.

Inspect its behavior and use it consistently.

Do not unwrap responses twice.

For any response contract that is unclear, inspect the actual route handler or test it with a valid authenticated session before implementing the UI.

---

# 5. FEATURE 2.1 — PERSONAL PROFILE

### Objective

Build a complete personal profile page for authenticated users.

The page should allow users to view and update their personal profile information.

### Endpoints

GET `/me`

PATCH `/me`

### Known update schema

The backend technical reference documents `ProfileUpdate` with these fields:

| Field | Type | Constraint |
|---|---|---|
| full_name | string or null | 1–100 characters |
| consent_save_history | boolean or null | Optional |
| consent_share_with_officers | boolean or null | Optional |

Do not add other update fields unless confirmed in the actual backend schema.

### Requirements

1. Fetch the current profile through GET `/me`.
2. Display the returned profile information.
3. Use the actual response fields.
4. Allow editing the full name.
5. Implement the consent settings if they are supported by the returned profile and update schema.
6. Submit changes through PATCH `/me`.
7. Refresh the profile query after a successful update.
8. Display a clear success notification.
9. Handle validation errors.
10. Handle loading and error states.

### Consent controls

Explain the meaning of:

- Save prediction/history consent.
- Share profile information with placement officers.

Do not enable or disable consent silently.

Use explicit user interaction.

### Important

The email address and account role may be displayed as read-only information if they are present in the backend response.

Do not assume their response property names.

---

# 6. FEATURE 2.2 — ACADEMIC PROFILE

### Objective

Create an academic profile page for students.

Personal profile and academic profile must remain separate resources with separate API operations.

### Endpoints

GET `/me/student-profile`

PUT `/me/student-profile`

### Known StudentProfileUpsert schema

The backend technical reference documents these fields:

| Field | Type | Validation |
|---|---|---|
| cgpa | float | 0–10 |
| internships | integer | 0–10 |
| projects | integer | 0–20 |
| certifications | integer | 0–20 |
| aptitude_score | integer | 0–100 |
| soft_skills_rating | float | 0–5 |
| extracurricular_activities | string | Yes or No |
| placement_training | string | Yes or No |
| ssc_marks | integer | 0–100 |
| hsc_marks | integer | 0–100 |

These are the documented request fields. Confirm them against the actual backend schema before implementation.

### Important CGPA rule

The backend uses a 0–10 CGPA scale.

Do not convert it to a 4.0 scale.

Do not display an incorrect 4.0-scale label.

### UI sections

Create a clean academic profile form with logical sections.

**Academic performance**
- CGPA
- SSC marks
- HSC marks

**Experience and practical work**
- Internships
- Projects
- Certifications

**Career readiness**
- Aptitude score
- Soft skills rating
- Extracurricular activities
- Placement training

### Form requirements

- Use appropriate numeric inputs.
- Prevent values outside the backend constraints.
- Show validation messages.
- Use Yes/No selectors for the two enum fields.
- Preserve decimal values for CGPA and soft skills rating.
- Display current saved values when available.
- Support creating an academic profile when none exists.
- Submit the complete required request body through PUT.
- Refresh the query after successful submission.

### Empty state

If the user has no academic profile, display an appropriate empty state with a clear action to complete it.

Do not display fake academic values.

---

# 7. FEATURE 2.3 — SKILLS MANAGEMENT

### Objective

Build a skill selection and proficiency management interface.

Students should be able to select skills from the backend catalogue and assign proficiency levels.

### Endpoints

GET `/skills`

GET `/me/skills`

PUT `/me/skills`

### Known request schema

The backend documents:

`UserSkillsReplace`

It contains:

`skills: list[UserSkillItem]`

Each item contains:

| Field | Type | Constraint |
|---|---|---|
| skill_id | UUID | Required |
| proficiency_level | integer | 1–3 |

### Important replacement behavior

PUT `/me/skills` is a complete replacement operation.

It is NOT an append operation.

The frontend must:
1. Load the available skill catalogue.
2. Load the user's existing selected skills.
3. Allow the user to add skills.
4. Allow the user to remove skills.
5. Allow the user to change proficiency.
6. Maintain the complete selected-skill list in frontend state.
7. Submit the entire list through PUT `/me/skills`.

Never submit only newly added skills.

### Proficiency labels

Use the following labels unless the backend supplies its own labels:

- Level 1 — Beginner
- Level 2 — Intermediate
- Level 3 — Advanced

The submitted values must remain integers 1, 2, and 3.

### UI requirements

Build:
- Searchable skill picker.
- Skill category grouping based on actual API response data.
- Selected skills section.
- Proficiency selector.
- Remove skill action.
- Save changes action.
- Empty state.
- Loading state.
- Error and retry state.

Do not invent skill categories.

If the backend response contains category information, use it.

If it does not, display the available skills without fabricated categories.

### Important

Before implementing, inspect the exact response structures of:
- GET `/skills`
- GET `/me/skills`

Do not assume that the API returns a particular nesting structure.

---

# 8. FEATURE 2.4 — STUDENT UNIVERSITY VERIFICATION

### Objective

Build the student-side university verification interface.

Students must be able to:
- View their current verification status.
- Submit a verification request.
- See whether their request is pending, approved, or rejected if these statuses are returned by the backend.
- View available remarks or rejection explanations if returned.

### Endpoints

POST `/university/verify-request`

GET `/university/verify-request/me`

### Request schema

The backend technical reference identifies the request model as:

`VerificationSubmitRequest`

However, its extracted field definition is incomplete.

Therefore, this is a mandatory contract-verification task.

Before creating the submission form:

1. Inspect the actual `VerificationSubmitRequest` Pydantic model.
2. Inspect the corresponding route handler.
3. Inspect the running OpenAPI schema.
4. Identify every required request field.
5. Identify field types and validation constraints.
6. Identify whether document upload is supported and the exact expected upload format.
7. Identify the actual status values returned by the backend.

Do not guess the submission fields.

If the exact contract cannot be established, do not invent a form or send speculative payloads. Document the blocker and continue with the independently verifiable parts of Phase 2.

### Student verification UI

Create a professional verification page with:

- Verification status.
- Submission form based on the verified schema.
- Submission button.
- Pending state.
- Approved state.
- Rejected state.
- Rejection remarks if available.
- Appropriate empty state.
- Error and retry behavior.

### Duplicate/approved conflict handling

The Phase 2 acceptance criteria explicitly require approved verification conflicts to be shown accurately.

If the backend rejects another request because an approved verification already exists:
- Show the backend's actual explanation.
- Do not show a generic success message.
- Do not create fake request records.
- Do not repeatedly resubmit automatically.

---

# 9. FEATURE 2.5 — OFFICER/ADMIN VERIFICATION REVIEW

### Objective

Implement the verification review interface for authorized users.

Permitted roles:

- placement_officer
- admin

### Endpoints

GET `/university/verifications`

POST `/university/verifications/{student_id}/review`

### Query parameter

The backend reference documents a `status_filter` parameter for the verification queue.

Confirm the exact supported values and default behavior before creating filters.

### Review request schema

`VerificationReviewRequest`

| Field | Type | Constraint |
|---|---|---|
| decision | string | approved or rejected |
| remarks | string or null | Maximum 500 characters |

### UI requirements

Build:
- Verification queue.
- Status filter.
- Student verification records.
- Relevant student information returned by the backend.
- Request detail view or detail panel.
- Approve action.
- Reject action.
- Remarks input.
- Confirmation before final review.
- Loading and error states.

### Decision behavior

For approval:
- Submit `decision: "approved"`.

For rejection:
- Submit `decision: "rejected"`.
- Allow remarks up to 500 characters.

Use the actual `student_id` returned by the API.

Never manufacture student IDs.

After a successful review:
- Refresh the verification queue.
- Display a success message.
- Prevent accidental duplicate submissions while a review is pending.

### Authorization

Only show this interface to placement_officer and admin roles.

Use the existing role information from AuthProvider.

The backend remains the final authorization authority.

Handle 403 responses correctly.

Do not assume that every admin or officer endpoint permits both roles. Follow the exact route access documented by the backend.

---

# 10. APPLICATION ROUTES AND NAVIGATION

Inspect the current React Router configuration before adding routes.

Use the existing authenticated application shell.

Add the following pages where appropriate:

- `/app/profile`
- `/app/profile/academic`
- `/app/skills`
- `/app/verification`
- `/app/verification/review`

These are proposed frontend routes, not backend endpoints.

Adjust them to match the actual existing routing conventions.

### Role visibility

| Feature | Allowed frontend roles |
|---|---|
| Personal profile | All authenticated roles |
| Academic profile | Student |
| Skills management | Student |
| Student verification | Student, admin |
| Verification review | Placement officer, admin |

Do not expose restricted navigation items to unauthorized users.

Use existing route guards where possible.

Do not build another authentication guard system.

---

# 11. FEATURE-BASED FILE ORGANIZATION

Follow the existing project structure.

A possible organization is:

`src/features/profile/`
- api/
- hooks/
- components/
- pages/
- schemas/

`src/features/skills/`
- api/
- hooks/
- components/
- pages/
- schemas/

`src/features/verification/`
- api/
- hooks/
- components/
- pages/
- schemas/

Use the existing folder conventions if they differ.

### API services

Keep API functions separate from UI components.

Suggested API service functions:

Profile:
- getMyProfile
- updateMyProfile
- getMyStudentProfile
- updateMyStudentProfile

Skills:
- getSkills
- getMySkills
- replaceMySkills

Verification:
- submitVerification
- getMyVerification
- getVerifications
- reviewVerification

Use the actual project naming conventions.

### TanStack Query

Create feature-specific query keys.

Examples:

- profileKeys
- skillsKeys
- verificationKeys

Use query invalidation after successful mutations.

Avoid unnecessary refetches.

Do not duplicate queries or create multiple competing sources of truth.

---

# 12. DESIGN AND USER EXPERIENCE

TalentIQ must look like a professional career-readiness SaaS platform.

The visual design must remain consistent with the existing Phase 1 application shell.

### Design direction

- Modern
- Minimal
- Professional
- Clean
- Structured
- Responsive
- Accessible

Avoid:
- Excessive gradients.
- Glassmorphism.
- Generic AI-themed visuals.
- Excessive animations.
- Unnecessary decorative charts.
- Large empty sections.
- Overly complicated forms.

### Layout requirements

Use:
- Clear page titles.
- Short descriptions.
- Consistent spacing.
- Proper section hierarchy.
- Reusable cards.
- Clear form labels.
- Consistent button styles.
- Responsive grids.
- Appropriate mobile layouts.

### User experience

Every feature must include relevant:
- Loading state.
- Empty state.
- Error state.
- Retry action.
- Form validation.
- Mutation pending state.
- Success feedback.
- Permission-denied state.

Use accessible form labels and keyboard-friendly controls.

Do not use browser alerts for normal application feedback if a reusable notification/toast system already exists.

---

# 13. VALIDATION AND ERROR HANDLING

Use Zod schemas that match the verified backend constraints.

Do not silently alter values to make requests pass.

Handle the following responses:

| HTTP status | Expected frontend behavior |
|---|---|
| 401 | Handle unauthenticated session |
| 403 | Display access denied |
| 404 | Display not found where appropriate |
| 409 | Display actual resource conflict |
| 422 | Display validation errors |
| 429 | Display rate-limit feedback |
| 500 | Display safe server-error message |
| Network error | Display connection failure and retry |

Map field-level validation errors where possible.

Preserve form values when a request fails.

Never display raw stack traces or secrets to users.

---

# 14. TESTING REQUIREMENTS

After implementing Phase 2, test each feature.

### Personal profile
- Fetch profile.
- Display actual API response.
- Update full name.
- Update supported consent values.
- Reload page and confirm persistence.
- Test invalid input.
- Test unauthenticated response.

### Academic profile
- Fetch existing profile.
- Display empty state when no record exists.
- Create academic profile.
- Update academic profile.
- Test all numeric boundaries.
- Test invalid enum values.
- Reload and confirm persistence.

### Skills
- Load catalogue.
- Load current user skills.
- Add skill.
- Remove skill.
- Change proficiency.
- Submit full replacement list.
- Reload and verify saved selection.

### Student verification
- Fetch current verification status.
- Submit a valid request using the actual schema.
- Test pending status.
- Test approved conflict.
- Test rejected status if available.

### Officer/admin verification
- Load review queue.
- Filter queue using supported values.
- Approve a request.
- Reject a request with remarks.
- Verify queue refresh.
- Test unauthorized access.

### Technical checks

Run:

`npm run build`

Run the project's existing lint command from package.json.

Fix errors introduced by Phase 2.

Do not disable lint rules or hide build errors merely to obtain a successful result.

Do not claim a workflow works unless it has actually been tested.

---

# 15. IMPLEMENTATION TRACKER — MANDATORY

Create and maintain this file:

`docs/implementation/IMPLEMENTATION_TRACKER.md`

This file is essential because future implementation phases will use it as the source of progress information.

The tracker must contain:

## Project information
- Project name: TalentIQ
- Frontend stack.
- Backend stack.
- API base URL.
- Current completed phase.
- Current implementation status.

## Phase overview

Maintain a table:

| Phase | Name | Status | Completion date |
|---|---|---|---|
| 0 | Foundation and API setup | Completed | Existing |
| 1 | Authentication and application shell | Completed | Existing |
| 2 | Profile, academic profile, skills and verification | In progress | |
| 3 | Dashboard and career path | Not started | |
| 4 | ML predictions | Not started | |
| 5 | Resume studio and AI coach | Not started | |
| 6 | Assessments and mock interviews | Not started | |
| 7 | Job board and applications | Not started | |
| 8 | Recruiter workspace and ATS | Not started | |
| 9 | Talent directory, scheduler and messaging | Not started | |
| 10 | Admin and officer operations | Not started | |
| 11 | Quality assurance and release | Not started | |

## Phase 2 detailed checklist

Track the following independently:

- [ ] 2.1 Personal profile
- [ ] 2.2 Academic profile
- [ ] 2.3 Skills management
- [ ] 2.4 Student verification
- [ ] 2.5 Officer/admin verification review
- [ ] 2.6 Integration testing and acceptance

For each completed subphase, record:
- Features implemented.
- Files created.
- Files modified.
- API endpoints integrated.
- Request/response contracts verified.
- Tests performed.
- Test results.
- Known issues.
- Remaining work.

## API integration record

Maintain a table:

| Feature | Method | Endpoint | Contract verified | Integrated | Tested |
|---|---|---|---|---|---|

Record all Phase 2 endpoints.

## Architecture decisions

Record:
- Important implementation decisions.
- Reusable components introduced.
- Query key conventions.
- Form validation conventions.
- Routing changes.
- Any known backend limitations.

## Known issues

Record unresolved problems with:
- Description.
- Affected feature.
- Error message.
- Whether frontend or backend related.
- Next action.

### Tracker maintenance rule

Update the tracker immediately after completing each subphase.

Never mark a feature completed just because its files have been created.

A feature is completed only after its API integration and acceptance tests have been checked.

Future phases must read this tracker before starting implementation.

---

# 16. PROMPT MANAGEMENT

Create a root-level folder:

`prompts/`

Save this Phase 2 implementation prompt inside:

`prompts/PHASE_02_IMPLEMENTATION.md`

Future implementation prompts will be stored in this same folder:

- PHASE_03_IMPLEMENTATION.md
- PHASE_04_IMPLEMENTATION.md
- PHASE_05_IMPLEMENTATION.md
- PHASE_06_IMPLEMENTATION.md
- PHASE_07_IMPLEMENTATION.md
- PHASE_08_IMPLEMENTATION.md
- PHASE_09_IMPLEMENTATION.md
- PHASE_10_IMPLEMENTATION.md
- PHASE_11_IMPLEMENTATION.md

Do not generate future phase prompts now.

The purpose of this folder is to maintain a permanent record of the instructions used for each implementation phase.

---

# 17. EXECUTION STRATEGY

Implement Phase 2 in the following order:

1. Project inspection and contract verification.
2. Personal profile.
3. Academic profile.
4. Skills management.
5. Student verification.
6. Officer/admin verification review.
7. Routing and navigation integration.
8. Testing and bug fixing.
9. Tracker update.
10. Final implementation report.

Work in controlled subphases.

Do not rush through all features in a single giant component.

Do not stop after creating API services or static UI. Complete the actual integration.

If a backend contract is unclear, investigate it first. If it remains unavailable, document the blocker instead of inventing a solution.

Do not modify working Phase 0 or Phase 1 functionality.

---

# 18. FINAL ACCEPTANCE CRITERIA

Phase 2 is complete only when:

- Personal profile loads and updates through the backend.
- Academic profile loads, creates and updates through the backend.
- Academic fields follow the exact backend constraints.
- Skills catalogue loads from the backend.
- Existing user skills load correctly.
- Skill proficiency values remain 1–3.
- Skills update sends the complete replacement list.
- Student verification submission uses the verified request schema.
- Student verification status is displayed from backend data.
- Officer/admin review queue works for permitted roles.
- Approve/reject decisions use exact backend values.
- Approved verification conflicts are handled accurately.
- Role-based access is respected.
- Data persists after reload.
- Loading, empty, error, success and validation states are implemented.
- No fake data is used.
- No backend code has been modified.
- No direct Supabase database operations have been introduced.
- Build and lint checks pass.
- Implementation tracker is updated.

---

# 19. FINAL RESPONSE REQUIRED

When Phase 2 is finished, provide a concise but complete report containing:

1. Features implemented.
2. Files created.
3. Files modified.
4. API endpoints integrated.
5. Tests performed and their results.
6. Build/lint status.
7. Known limitations or unresolved backend contract issues.
8. Confirmation that no backend files were modified.
9. Location of the implementation tracker.
10. Confirmation that the Phase 2 prompt was saved in the prompts folder.

Do not report success for untested functionality.

**Start by inspecting the project and both reference documents. Then implement Phase 2 according to this specification.**