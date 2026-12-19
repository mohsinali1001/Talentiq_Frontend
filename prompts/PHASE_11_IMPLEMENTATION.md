# TalentIQ — Phase 11 Implementation Prompt: Quality Assurance and Release

You are working on the final implementation phase of **TalentIQ**, an AI-powered career development and recruitment platform.

Your task is to perform a comprehensive quality assurance audit, integration testing, defect resolution, and production release preparation for the existing TalentIQ frontend.

This is **Phase 11 — Quality Assurance and Release**.

Do not treat this phase as an opportunity to add new features or redesign the application. The priority is to verify that the existing implementation works correctly, identify genuine problems, fix frontend issues, and prepare a stable release.

---

## 1. Mandatory Project Inspection

Before performing any work, inspect the following:

1. Read the complete `Implementation Tracker`.
2. Read the `Frontend Implementation Specification`.
3. Inspect the existing frontend project structure.
4. Review the implementation of Phases 0–10.
5. Inspect the existing API client, authentication provider, route guards, layouts, query providers, shared components, and feature modules.
6. Inspect the backend technical reference and actual backend source where necessary to verify API behavior.
7. Review the existing environment configuration and deployment setup.
8. Identify existing tests, scripts, and test dependencies.

Use the implementation tracker as the source of truth for completed work and outstanding issues.

Do not assume that a feature works simply because its implementation is marked complete.

Do not recreate existing components or introduce duplicate implementations.

## 2. Phase 11 Objectives

The objectives are:

- Verify the complete frontend implementation.
- Test authentication and role-based access control.
- Test frontend-to-backend API integration.
- Verify data loading, mutations, and persistence.
- Test all major user workflows.
- Test responsive layouts and navigation.
- Identify and fix genuine bugs.
- Verify privacy and security requirements.
- Validate production build and deployment configuration.
- Prepare release documentation.

## 3. Subphase 11.1 — Complete Application Audit

Inspect the complete frontend implementation.

Verify:

- All routes resolve correctly.
- All pages render without runtime errors.
- Navigation links point to valid routes.
- Sidebar links are filtered according to user roles.
- Protected routes enforce the correct permissions.
- Public pages work without authentication.
- Loading states are implemented.
- Empty states are implemented.
- Error states are implemented.
- Forms display validation errors correctly.
- API errors are presented clearly.
- Mutation success and failure feedback works.
- Query invalidation updates affected screens.
- No unnecessary duplicate API requests occur.
- No major React console warnings or errors exist.

Create a list of identified issues with severity:

- Critical
- High
- Medium
- Low

Do not modify files until the initial audit has identified and documented the relevant issues.

## 4. Subphase 11.2 — Authentication and Authorization Testing

Test the complete authentication workflow.

Verify:

- Login with valid credentials.
- Login with invalid credentials.
- Logout.
- Session persistence after page reload.
- Session expiration handling.
- Unauthorized access to protected routes.
- Redirect behavior for unauthenticated users.
- Correct dashboard redirection based on role.
- Access-denied behavior for unauthorized roles.
- Profile loading after authentication.
- Authenticated API requests include the correct access token.
- Expired or invalid tokens are handled appropriately.

Test all supported roles:

- `student`
- `recruiter`
- `placement_officer`
- `hr_demo`
- `admin`

Use the backend's actual authorization rules as the authority.

Do not assume that frontend route protection replaces backend authorization.

Never weaken role restrictions to make a test pass.

## 5. Subphase 11.3 — Feature-by-Feature Integration Testing

Test the existing functionality across all implementation phases.

### Phase 2 — Profile and Verification

Test:

- Personal profile retrieval and update.
- Academic profile retrieval and update.
- Skills catalogue loading.
- Skill selection and proficiency updates.
- Student verification submission.
- Verification status display.
- Officer/admin verification queue.
- Approval and rejection workflows.

Verify that changes persist after page reload.

### Phase 3 — Dashboard and Career Path

Test:

- Student dashboard data loading.
- Career readiness information.
- Profile setup progress.
- Career role catalogue.
- Career path search.
- Supported algorithm selection.
- Algorithm comparison.
- Placement what-if analysis.
- Baseline preservation during simulations.

### Phase 4 — ML Predictions

Test:

- Placement prediction.
- Attrition prediction with authorized roles.
- Dynamic schema loading.
- Form validation.
- Prediction result rendering.
- Prediction history.
- Filtering and pagination.
- Prediction detail.
- Prediction deletion.
- CSV export.
- Model metadata.

Verify that model results and disclaimers are displayed accurately.

### Phase 5 — Resume Studio and AI Coach

Test:

- PDF resume upload.
- PDF file type and size validation.
- Raw resume text parsing.
- Parsed resume information.
- Extracted text display.
- ATS scoring.
- Resume bullet improvement.
- AI career coach messages.
- Error handling for failed AI requests.

Ensure resume content and sensitive information are not exposed in URLs, browser storage, or logs.

### Phase 6 — Assessments and Mock Interviews

Test:

- Assessment topics.
- Starting an assessment.
- Question navigation.
- Answer selection.
- Quiz submission.
- Result rendering.
- Verified badges.
- Mock interview creation.
- Interview question submission.
- Evaluation feedback.
- Interview history.
- Interview detail.

Verify refresh behavior for stateless assessment sessions.

### Phase 7 — Job Board and Applications

Test:

- Public job listing.
- Job search and filters.
- Job details.
- Save and unsave jobs.
- Job application submission.
- Duplicate application handling.
- Saved jobs.
- My applications.
- Application status display.

### Phase 8 — Recruiter Workspace and ATS

Test:

- Recruiter dashboard.
- Company profile retrieval and update.
- Job creation.
- AI job description drafting.
- Job editing.
- Applicant listing.
- Applicant filtering and sorting.
- Applicant detail and resume review.
- Individual application status updates.
- Bulk application status updates.
- Candidate ranking.
- Candidate comparison.
- CSV export.

Verify ownership restrictions and role permissions.

### Phase 9 — Talent Directory, Scheduler and Messaging

Test:

- Talent directory search.
- Candidate filtering and sorting.
- Scheduler form validation.
- Schedule solving.
- Unsatisfiable scheduling results.
- Explicit schedule saving.
- Saved schedules retrieval.
- Conversation creation.
- Conversation listing.
- Message retrieval and sending.
- Read status.
- Unread counts.
- Notification listing.
- Mark-one-read and mark-all-read.

Do not introduce polling or WebSockets. Follow the existing request-based refresh implementation.

### Phase 10 — Admin and Officer Operations

Test:

- Admin/officer summary dashboard.
- Model metadata.
- Consented student records.
- Admin user listing.
- User role updates.
- Self-role update rejection.
- Skill node creation, update, and deletion.
- Skill edge creation and deletion.
- Career role creation, update, and deletion.
- Correct role-specific access restrictions.

Pay particular attention to the difference between `admin` and `placement_officer` permissions.

---

## 6. Subphase 11.4 — Live API and Database Integration Testing

The tracker identifies live authenticated Supabase end-to-end testing as the major outstanding verification requirement.

Perform real integration tests using the connected backend and Supabase environment when available.

Verify:

- API requests succeed with valid authentication.
- API requests fail appropriately without authentication.
- Correct user data is returned.
- Database mutations persist.
- Data remains correct after page reload.
- Query invalidation refreshes affected data.
- Pagination and filtering work.
- File uploads and downloads work.
- Error responses are normalized correctly.
- Unauthorized requests return appropriate access-denied behavior.

Use actual test accounts for the supported roles.

Use controlled test records and avoid modifying or deleting real user data.

Important: Do not claim that live Supabase testing passed if the required credentials, network access, test accounts, or runtime are unavailable.

If live testing cannot be performed, clearly document:

- What was tested.
- What could not be tested.
- Why it could not be tested.
- What is required to complete the test.

Do not substitute mocked tests for real database verification without explicitly identifying them as mocked tests.

---

## 7. Subphase 11.5 — Automated Testing and Defect Resolution

Run the existing project checks.

At minimum:

1. Run the complete frontend lint command.
2. Run all existing unit tests.
3. Run all existing integration tests.
4. Run Zod validation and helper tests.
5. Run the production build.
6. Run available backend contract checks without changing backend code.
7. Inspect browser console errors.
8. Inspect network failures.
9. Inspect missing assets and broken routes.

Use the existing project scripts and testing libraries where possible.

Add tests only where important coverage is missing.

Fix verified defects in the frontend.

After every meaningful fix:

- Re-run the relevant test.
- Re-run lint.
- Re-run the production build when appropriate.
- Verify that existing functionality has not regressed.

Do not modify the backend unless I explicitly authorize it.

Do not hide failing tests, disable validation, weaken assertions, or suppress errors merely to achieve a passing result.

---

## 8. Subphase 11.6 — UI, Responsive Design and Accessibility Audit

Inspect the application at:

- Desktop: 1440px
- Laptop: 1280px
- Tablet: 768px
- Mobile: 375px

Verify:

- No horizontal overflow.
- Sidebar and mobile navigation work.
- Forms remain usable on small screens.
- Tables remain readable.
- Dialogs fit within the viewport.
- Cards and layouts maintain consistent spacing.
- Text remains readable.
- Buttons have clear labels.
- Interactive controls have accessible names.
- Keyboard navigation works.
- Focus indicators are visible.
- Color contrast is reasonable.
- Loading and error states are visually consistent.

Maintain the existing TalentIQ design language.

Do not redesign the entire interface.

Do not introduce unnecessary gradients, glassmorphism, animations, or new design libraries.

Only make UI changes that improve usability, consistency, accessibility, or resolve a verified defect.

---

## 9. Subphase 11.7 — Security and Privacy Audit

Inspect the frontend for:

- Direct Supabase database access using `.from()`.
- Sensitive information in URLs.
- Sensitive information in `localStorage` or `sessionStorage`.
- Resume content or applicant information in console logs.
- Unsafe HTML rendering.
- Missing role restrictions.
- Exposed environment secrets.
- Insecure external links.
- Incorrect file upload validation.
- Unnecessary exposure of applicant data.
- Inappropriate caching of sensitive information.

Maintain the existing requirements:

- Do not use `dangerouslySetInnerHTML`.
- Do not put resume text, applicant data, or private messages in URLs.
- Do not store sensitive user content in browser storage.
- Do not log sensitive information.
- Do not expose secret API keys in frontend code.
- Do not use frontend authorization as a substitute for backend authorization.
- Do not introduce direct Supabase database queries.

Do not weaken privacy protections to make the application easier to test.

---

## 10. Subphase 11.8 — Production Configuration and Build Verification

Inspect the production configuration.

Verify:

- Correct Vite environment variable usage.
- API base URL configuration.
- Supabase public configuration.
- No secrets are included in frontend environment variables.
- No hardcoded localhost API URL remains in production configuration.
- React Router works with the intended hosting provider's SPA fallback.
- Static assets load correctly.
- Production build completes successfully.
- Build output does not contain unintended development artifacts.

Prepare a production environment example file if one is missing.

Use placeholders for secrets and document which variables must be configured.

Do not invent deployment credentials or production URLs.

Do not deploy the application without my explicit permission.

---

## 11. Subphase 11.9 — Documentation and Release Preparation

Update the project documentation.

Prepare or update:

1. Final project README.
2. Frontend installation instructions.
3. Environment variable documentation.
4. Development run instructions.
5. Production build instructions.
6. Testing instructions.
7. Supported user roles and permissions.
8. Known limitations.
9. Release verification report.

The final QA report must contain:

- Total tests executed.
- Passed tests.
- Failed tests.
- Skipped tests.
- Lint results.
- Build results.
- Integration test results.
- Live Supabase E2E results.
- Security audit results.
- Remaining known issues.
- Release readiness assessment.

Do not report a test as passed unless it was actually executed successfully.

---

## 12. Implementation Tracker Updates

Update the existing `Implementation Tracker`.

Add a detailed Phase 11 section with these subphases:

- [ ] 11.1 Complete application audit
- [ ] 11.2 Authentication and authorization testing
- [ ] 11.3 Feature-by-feature integration testing
- [ ] 11.4 Live API and database integration testing
- [ ] 11.5 Automated testing and defect resolution
- [ ] 11.6 UI, responsive design and accessibility audit
- [ ] 11.7 Security and privacy audit
- [ ] 11.8 Production configuration and build verification
- [ ] 11.9 Documentation and release preparation

Mark each item complete only after its acceptance criteria have actually passed.

Keep the tracker accurate. Clearly distinguish code implementation, static verification, mocked integration testing, and live authenticated testing.

Do not mark the entire project as fully verified if live authenticated Supabase testing remains outstanding.

---

## 13. Strict Development Rules

These rules are mandatory:

1. Work only inside the existing TalentIQ frontend project.
2. Do not modify the backend without my explicit permission.
3. Do not change the database schema.
4. Do not invent endpoints or backend response fields.
5. Do not add unnecessary dependencies.
6. Do not recreate existing features.
7. Do not replace working architecture with a new architecture.
8. Do not introduce mock data into production functionality.
9. Do not remove existing functionality to simplify testing.
10. Do not overwrite environment configuration with guessed values.
11. Preserve the existing feature-based architecture.
12. Use JavaScript, not TypeScript.
13. Maintain existing React, Vite, Tailwind CSS v4, TanStack Query, Axios, React Hook Form, and Zod conventions.
14. Keep changes minimal, targeted, and maintainable.

If a problem requires backend modification, document the issue and explain why the frontend cannot resolve it. Wait for my authorization before changing backend code.

---

## 14. Final Acceptance Criteria

Phase 11 can be considered complete only when:

- All existing frontend routes have been audited.
- All five user roles have been checked for correct access restrictions.
- Major feature workflows have been tested.
- Existing automated tests pass.
- Lint passes without new errors.
- Production build succeeds.
- Verified frontend defects have been fixed.
- Security and privacy checks have been completed.
- Responsive layouts have been checked.
- Documentation has been updated.
- The implementation tracker accurately reflects the results.
- Remaining limitations are documented.

Live Supabase E2E verification must be reported separately. If the environment does not permit it, Phase 11 must remain partially complete rather than being falsely marked as fully complete.

## 15. Final Execution Instructions

Start with a complete audit and testing plan.

Before making changes, provide:

1. Current project status.
2. Existing test infrastructure.
3. Identified testing gaps.
4. Known issues from the implementation tracker.
5. Proposed testing sequence.
6. Any environment access required.

Then proceed with Phase 11 systematically.

Do not attempt to fix everything in one uncontrolled operation. Work in small, verifiable steps.

After completing each subphase, report:

- What was tested.
- What passed.
- What failed.
- What was fixed.
- Files changed.
- Remaining issues.

At the end, provide a final QA and release report.

**The goal is a genuinely tested and release-ready TalentIQ frontend, not simply a successful build.**