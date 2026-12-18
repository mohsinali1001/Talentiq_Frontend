# TALENTIQ — PHASE 03 IMPLEMENTATION
## Student Dashboard, Career Readiness, Career Path & What-If Analysis

You are the frontend implementation agent for TalentIQ, an AI-powered career readiness and talent intelligence platform.

Your task is to implement Phase 3 completely inside the existing `TALENTIQ_Frontend` repository.

You are working with the Hydrogen 4 agent model in Antigravity.

The implementation must follow the existing architecture, the original frontend specification, the actual backend API contracts, and the current implementation tracker.

---

# 1. FIRST: READ PROJECT REFERENCES

Before writing code, read these files:

1. `Main references/TalentIQ_Frontend_Implementation_Specification.docx`
2. The available backend technical reference in `Main references/`.
3. `docs/implementation/IMPLEMENTATION_TRACKER.md`
4. `prompts/PHASE_02_IMPLEMENTATION.md`

If the backend technical reference is available in Markdown or DOCX, read the available version.

The implementation tracker is the source of truth for the current frontend implementation state.

Inspect the actual source code before making assumptions.

Do not recreate existing functionality.

---

# 2. PROJECT CONTEXT

### Frontend stack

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

### Backend stack

- Python FastAPI
- Supabase PostgreSQL
- Supabase Auth

### API base URL

`http://127.0.0.1:8000/api/v1`

### Existing implementation

Phase 0 and Phase 1 are completed.

Phase 2 has been implemented and verified against backend OpenAPI/Pydantic contracts, frontend validation, linting, and build checks.

Its live authenticated Supabase end-to-end tests remain pending according to the current tracker.

Phase 2 includes:

- Personal profile
- Academic profile
- Skills management
- Student verification
- Officer/admin verification review
- Application shell
- Responsive sidebar
- Role-based route guards
- Toast notifications
- Shared UI components
- API error normalization

Reuse these implementations.

Do not rebuild them.

---

# 3. NON-NEGOTIABLE RULES

## Rule 1 — Absolutely no backend changes

This phase is frontend-only.

DO NOT:

- Modify FastAPI source code.
- Modify API routes.
- Modify Pydantic schemas.
- Modify backend services.
- Modify repositories.
- Modify Supabase database schemas.
- Modify SQL migrations.
- Modify backend authentication.
- Modify backend environment variables.
- Add backend endpoints.
- Change backend algorithms.
- Change existing business logic.

If an endpoint is missing or does not provide required information, document the limitation.

Do not attempt to fix it through backend modifications.

## Rule 2 — Backend is the source of truth

Never invent:

- Career roles.
- Role slugs.
- Career graph nodes.
- Skill relationships.
- Algorithm values.
- Path results.
- Readiness scores.
- Placement probabilities.
- Estimated cost.
- Estimated effort.
- What-if metrics.
- Dashboard statistics.

Use only actual API-returned data.

## Rule 3 — No direct Supabase database operations

Supabase JS is used for authentication/session management only.

All application data must be retrieved through FastAPI.

Do not query Supabase tables directly from React components.

## Rule 4 — Preserve existing architecture

Reuse:

- Axios API client.
- AuthProvider.
- React Router.
- TanStack Query.
- Existing AppShell.
- Existing RequireRole guard.
- Existing shared UI components.
- Existing toast provider.
- Existing error normalization.

Do not introduce another HTTP client.

Do not create another authentication provider.

Do not rewrite working Phase 0, Phase 1, or Phase 2 code.

## Rule 5 — Do not use fake data

No static demo scores.

No fake career paths.

No fake recommendations.

No hardcoded chart values.

No artificial algorithm results.

If the backend returns no data, show a meaningful empty state.

## Rule 6 — Keep the implementation modular

Use the existing feature-based architecture.

Separate:

- API services.
- Query hooks.
- Query keys.
- Validation schemas.
- Components.
- Pages.

Do not put the entire Phase 3 implementation into one large component.

---

# 4. PHASE 3 SCOPE

Phase 3 contains four main features:

| Subphase | Feature |
|---|---|
| 3.1 | Student dashboard and career readiness |
| 3.2 | Career roles catalogue and selector |
| 3.3 | Career path search and algorithm comparison |
| 3.4 | Placement what-if analysis |
| 3.5 | Integration, responsive QA and acceptance |

Implement these in order.

---

# 5. SUBPHASE 3.1 — STUDENT DASHBOARD

## Objective

Create a professional student dashboard that gives the student a clear overview of career readiness and recommended next actions.

The dashboard must use real information from the backend.

The student dashboard should be the primary landing page for users with the `student` role.

### Dashboard content

Organize the dashboard into the following sections where the required backend information is available.

### A. Welcome section

Display:

- Student's name.
- Short personalized welcome message.
- Current account/profile information when available.
- A clear primary action to continue career preparation.

Use the existing AuthProvider or backend profile data.

Do not make another unnecessary profile request if the information is already available and current.

### B. Career readiness overview

Display readiness information returned by the backend.

Possible UI elements include:

- Overall readiness score.
- Readiness category or label.
- Profile completion.
- Academic profile completion.
- Skill profile completion.
- Verification status.
- Career readiness breakdown.

However, these values must only be displayed if the backend actually provides them.

Do not calculate a new readiness score in React.

Do not manufacture a readiness percentage by adding arbitrary weights to profile fields.

If no readiness endpoint or field exists, do not create a fake score.

Display an informative unavailable state or omit that KPI.

### C. Profile completion

Use actual data available from existing endpoints where necessary:

- GET `/me`
- GET `/me/student-profile`
- GET `/me/skills`
- GET `/university/verify-request/me`

Display completion information only when it can be derived reliably from the actual returned data and documented requirements.

Do not confuse profile completeness with the backend's official readiness score.

If displaying a frontend-derived checklist, label it as profile setup progress, not an official readiness score.

### D. Career preparation overview

Provide links to:

- Personal profile.
- Academic profile.
- Skills.
- Verification.
- Career path.
- Placement predictor (Phase 4 implementation will be separate).

Do not implement Phase 4 placement prediction forms in this phase.

### E. Recommended next actions

Create role-aware next-action cards.

For the student dashboard, possible actions may include:

- Complete personal profile.
- Complete academic profile.
- Add professional skills.
- Submit university verification.
- Explore a career path.
- Improve missing profile information.

These recommendations must be based on actual backend data.

Do not recommend completing something that is already completed.

Do not claim that a student has a missing skill or incomplete profile without evidence.

Use clear actions that navigate to existing frontend routes.

### F. Recent activity

Only display recent predictions, applications, or interviews if an existing backend endpoint provides the information and its response contract is verified.

These features are primarily implemented in later phases.

Do not create fake recent activity records.

If no activity endpoint is currently appropriate, omit the section.

### Dashboard API verification

Before implementation:

1. Inspect the frontend specification's endpoint catalogue.
2. Inspect actual FastAPI route modules.
3. Identify the exact student readiness/dashboard endpoint, if one exists.
4. Inspect its response structure.
5. Identify which fields are suitable for dashboard cards.
6. Inspect permissions for the endpoint.
7. Verify how missing data is represented.

Do not assume a route named `/dashboard` or `/readiness` exists.

Use only confirmed endpoints.

If there is no dedicated dashboard summary endpoint, combine only the existing read endpoints that are appropriate and permitted.

Avoid excessive API calls and duplicate requests.

---

# 6. SUBPHASE 3.2 — CAREER ROLES CATALOGUE AND SELECTOR

## Objective

Build a career-role discovery interface using the backend's career-role catalogue.

### Endpoint

GET `/career-path/roles`

### Backend permissions

The frontend specification identifies:

- student
- admin

Confirm actual route-level permissions before implementation.

### Requirements

1. Fetch available career roles from the backend.
2. Display the actual returned roles.
3. Use backend-returned IDs and `role_slug` values.
4. Display available role names and descriptions when returned.
5. Support role selection.
6. Provide a search/filter interface if the returned data supports it.
7. Handle empty catalogue responses.
8. Handle loading and error states.
9. Preserve the selected role for subsequent career-path operations.

### Role cards

Create professional career-role cards.

Each card should display only available information, such as:

- Role title.
- Role description.
- Category.
- Other backend-provided metadata.

Do not invent salaries, employment rates, demand levels, or market statistics.

### Selection behavior

When a student selects a role:

- Store the backend-returned `role_slug`.
- Make the selected role visible.
- Provide an action to explore its career path.
- Pass the actual slug to the career-path workflow.

Never generate a slug from the displayed role name if the backend provides one.

### Empty state

If no roles are returned, display an appropriate message.

Do not insert sample roles to fill the screen.

---

# 7. SUBPHASE 3.3 — CAREER PATH SEARCH AND ALGORITHM COMPARISON

## Objective

Build a complete career-path planning interface.

The student selects a target career role, chooses an algorithm, requests a career path, and views the actual result returned by the backend.

### Endpoints

GET `/career-path/roles`

POST `/career-path/search`

POST `/career-path/compare`

### Backend permissions

The frontend specification identifies:

- student
- admin

Verify exact permissions from the actual backend route.

### Important backend request models

The search endpoint uses:

`CareerPathSearchRequest`

The comparison endpoint uses:

`CareerPathCompareRequest`

The frontend specification identifies `role_slug` and supported algorithm values.

Inspect the exact Pydantic schemas and route implementations before creating the forms.

Do not guess additional request properties.

## Supported algorithms

The frontend specification documents these exact algorithm values:

| API value | UI label |
|---|---|
| `ucs` | Uniform Cost Search |
| `bfs` | Breadth-First Search |
| `astar` | A* Search |
| `greedy` | Greedy Best-First Search |

Use these exact API values.

Before implementation, confirm that all four values are still supported by the actual backend.

Do not send display labels as API values.

Do not add unsupported algorithms.

## Career path search flow

1. Student opens Career Path.
2. Load available roles.
3. Student selects a target role.
4. Student selects an algorithm.
5. Student submits the search.
6. Call POST `/career-path/search`.
7. Display the returned career path.

### Career path result UI

Render the actual server response.

Where returned, display:

- Target career role.
- Starting skill or node.
- Ordered path steps.
- Skill names.
- Connections.
- Estimated effort.
- Estimated cost.
- Total path cost.
- Algorithm used.
- Other returned metadata.

Do not assume every response contains all these properties.

Inspect the actual response and display only the fields that exist.

### Career graph visualization

The career path should be visually understandable.

Use an appropriate visual layout:

- Ordered step cards.
- Connected progression.
- Skill progression indicators.
- Clear starting and target nodes.

If the backend returns graph edges or node relationships, render them accurately.

Do not manufacture graph connections.

Do not invent missing skill nodes.

If a full interactive graph cannot be supported cleanly with existing dependencies, implement a clear step-by-step path visualization instead.

Do not add a graph library unless it provides a genuine benefit and is justified.

### Algorithm comparison

Implement comparison through:

POST `/career-path/compare`

The comparison interface should:

1. Allow the student to choose a target role.
2. Use the exact request schema.
3. Submit comparison using the supported algorithms.
4. Render the actual comparison response.
5. Clearly distinguish the result of each algorithm.
6. Display returned metrics where available.

Possible comparison metrics include:

- Path cost.
- Number of steps.
- Total effort.
- Execution information.
- Other backend-returned metrics.

Display only actual returned fields.

Do not calculate algorithm performance in React.

Do not claim one algorithm is better unless the returned data supports that conclusion.

### Important algorithm rule

The backend performs the graph search.

React must never reimplement:

- UCS
- BFS
- A*
- Greedy Best-First Search

The frontend only collects inputs, sends requests, and renders results.

### Loading and errors

While a career path request is running:

- Show a clear loading state.
- Prevent accidental duplicate submissions.
- Preserve selected inputs.

If a request fails:

- Show the normalized backend error.
- Keep the selected role and algorithm.
- Allow retry.

If no path is found, show the actual backend result or a clear empty result state.

Do not manufacture an alternative path.

---

# 8. SUBPHASE 3.4 — PLACEMENT WHAT-IF ANALYSIS

## Objective

Implement the placement what-if analysis workflow.

This feature allows permitted users to explore how changes in relevant inputs affect returned readiness or placement-related metrics.

It must be implemented only through the existing backend analytics/what-if functionality.

### Important endpoint discovery requirement

The frontend specification includes placement what-if analysis but the exact endpoint and request schema must be confirmed from the backend.

Before implementing:

1. Inspect the backend API endpoint catalogue.
2. Inspect the analytics API module.
3. Inspect the placement-related API module if relevant.
4. Inspect the actual route handlers.
5. Inspect request Pydantic schemas.
6. Inspect the service implementation.
7. Confirm the exact HTTP method and endpoint.
8. Confirm exact role permissions.
9. Confirm the response structure.
10. Confirm whether the endpoint accepts baseline data, simulation changes, or another request format.

Do not assume an endpoint named `/analytics/what-if` exists.

Do not invent request fields.

Do not reuse the normal placement prediction endpoint as a replacement unless the backend explicitly defines that behavior.

If the exact what-if capability cannot be found in the backend, document the blocker and do not create a fake simulation feature.

## Permitted roles

The specification describes what-if access for student/officer/admin where permitted.

However, actual route-level permissions are authoritative.

Verify access separately for:

- student
- placement_officer
- admin

Do not assume all three roles can use the same endpoint.

## UI requirements

Where supported by the backend, implement:

- Baseline information.
- Editable simulation inputs.
- Run simulation action.
- Simulated result.
- Baseline-versus-simulated comparison.
- Difference indicators.
- Clear reset action.

### Baseline protection — critical requirement

The baseline must remain unchanged.

The what-if workflow must use a separate local simulation state.

Never overwrite the original baseline query data.

Never mutate cached baseline objects.

Never send simulated values through a mutation that changes the student's saved profile.

Never automatically save simulation inputs to the academic profile or skill profile.

The comparison must distinguish:

**Baseline**
- Actual data or baseline result returned by the backend.

**Simulation**
- Result returned for the hypothetical input.

Display differences only when both values are returned and comparable.

Do not calculate an official readiness score locally.

Do not imply that hypothetical results guarantee future placement.

### Visual comparison

Use a clear comparison layout.

For example:

- Baseline metric.
- Simulated metric.
- Difference.
- Returned explanation or metadata.

Do not use fabricated values.

If the API returns no meaningful difference metric, do not invent one.

---

# 9. DASHBOARD AND ROLE-AWARE NAVIGATION

Inspect the current `AppShell` and navigation implementation.

Do not rebuild the application shell.

Ensure the student can access:

- Dashboard.
- Career path.
- Profile.
- Academic profile.
- Skills.
- Verification.
- Other already implemented student features.

Suggested frontend routes:

- `/app/student/dashboard`
- `/app/student/career-path`

These are frontend routes, not backend endpoints.

Follow the existing routing conventions if they differ.

### Role restrictions

The specification identifies career path as available to:

- student
- admin

The student dashboard is intended for:

- student

Confirm exact backend permissions.

Use the existing `RequireRole` component.

Hide unauthorized navigation items.

Direct URL access must be guarded.

The backend remains the final authorization authority.

Handle 401 and 403 responses through the existing API error system.

Do not create a new role-management system.

---

# 10. FEATURE-BASED FILE ORGANIZATION

Extend the existing structure.

Do not create duplicate folders.

Suggested organization:

## Dashboard

`src/features/dashboard/`

- api/
- hooks/
- components/
- pages/
- schemas/

## Career path

`src/features/career-path/`

- api/
- hooks/
- components/
- pages/
- schemas/

Use the existing project conventions if they differ.

### Suggested dashboard components

- StudentWelcomeSection
- ReadinessOverview
- ProfileCompletionCard
- NextActionsSection
- CareerPreparationOverview
- RecentActivitySection (only if backed by a real endpoint)

### Suggested career-path components

- CareerRoleSelector
- CareerRoleCard
- AlgorithmSelector
- CareerPathSearchForm
- CareerPathResult
- CareerPathStep
- CareerPathTimeline
- AlgorithmComparison
- WhatIfAnalysis
- BaselineComparison

Only create components that are actually needed.

Avoid over-fragmentation.

---

# 11. API SERVICES AND QUERY MANAGEMENT

Keep API requests in feature-specific API modules.

Suggested service functions:

Dashboard:
- getStudentDashboard (only if a verified dashboard endpoint exists)
- getStudentReadiness (only if a verified readiness endpoint exists)

Career path:
- getCareerRoles
- searchCareerPath
- compareCareerPaths

What-if:
- runPlacementWhatIf (only after confirming the real endpoint)

Use exact endpoint paths and request properties from backend source.

### TanStack Query

Create feature-specific query keys.

Examples:

- dashboardKeys
- careerPathKeys

Use appropriate query invalidation and cache management.

Career-role catalogue queries can be cached appropriately.

Do not cache simulation results as baseline profile data.

Keep baseline and hypothetical simulation state separate.

Avoid duplicate API calls.

Use the existing API client and response utilities.

Do not manually attach authorization headers if the shared Axios client already handles them.

---

# 12. DESIGN AND USER EXPERIENCE

TalentIQ must retain a clean, professional SaaS design.

### Design direction

- Modern.
- Minimal.
- Professional.
- Structured.
- Consistent.
- Responsive.
- Accessible.

Avoid:

- Excessive gradients.
- Glassmorphism.
- Generic AI-themed visuals.
- Excessive animation.
- Decorative charts with no real data.
- Unnecessary visual complexity.
- Oversized empty dashboard cards.

### Dashboard design

The student dashboard should prioritize:

1. Welcome and career preparation.
2. Readiness overview.
3. Profile progress.
4. Next recommended actions.
5. Career path entry point.

Use clear visual hierarchy.

Do not overcrowd the dashboard.

### Career path design

Make the path easy to understand.

The student should be able to identify:

- Selected target role.
- Chosen algorithm.
- Starting point.
- Required skill progression.
- Final target.

Use the backend's actual response.

### Responsive requirements

Support:

- Desktop.
- Tablet.
- Mobile.

Career-path result cards and comparison tables must remain usable on small screens.

Do not introduce horizontal overflow.

---

# 13. VALIDATION AND ERROR HANDLING

Use Zod and React Hook Form where forms are needed.

Validation must match the actual backend request models.

Handle:

| HTTP status | Frontend behavior |
|---|---|
| 401 | Handle unauthenticated session |
| 403 | Display access denied |
| 404 | Display not found or unavailable result |
| 409 | Display actual resource conflict |
| 422 | Display validation errors |
| 429 | Display rate-limit message |
| 500 | Display safe server error |
| Network error | Display connection error and retry |

Preserve user selections after failed requests.

Do not display raw stack traces.

Do not expose secrets or access tokens.

Use the existing toast and error components.

---

# 14. TESTING REQUIREMENTS

Test every Phase 3 feature.

## Dashboard

- Student dashboard loads.
- Current student identity displays correctly.
- Readiness values come from backend.
- No fabricated KPIs appear.
- Profile completion uses actual information.
- Next actions reflect actual missing information.
- Empty states work.
- API errors are handled.
- Mobile layout works.

## Career roles

- Roles catalogue loads.
- Role cards display actual data.
- Search/filter works if supported.
- Selected `role_slug` is preserved.
- Empty catalogue is handled.
- Unauthorized access is blocked.

## Career path

- Search form uses exact backend request schema.
- Supported algorithm values are exact.
- Search result renders backend data.
- Steps are displayed in the correct order.
- Missing optional fields do not break the UI.
- Comparison endpoint works.
- Comparison results are distinguished correctly.
- No algorithm is reimplemented in React.
- Error and empty states work.

## What-if analysis

- Exact endpoint and schema verified.
- Only permitted roles can access the feature.
- Baseline is displayed correctly.
- Simulation uses separate state.
- Baseline cache is not mutated.
- Simulation does not update the saved profile.
- Comparison uses actual backend response.
- Reset restores the original local simulation inputs.

## Technical checks

Run:

`npm run build`

Run the existing lint command from `package.json`.

Run available frontend tests.

Fix all issues introduced by Phase 3.

Do not disable lint rules to hide errors.

Do not claim a feature is tested if only static inspection was performed.

---

# 15. IMPLEMENTATION TRACKER — MANDATORY

Update:

`docs/implementation/IMPLEMENTATION_TRACKER.md`

Do not replace the entire tracker with a new short document.

Preserve all Phase 0, Phase 1, and Phase 2 records.

Add Phase 3 to the phase overview.

Use the following checklist:

- [ ] 3.1 Student dashboard and career readiness
- [ ] 3.2 Career roles catalogue and selector
- [ ] 3.3 Career path search and algorithm comparison
- [ ] 3.4 Placement what-if analysis
- [ ] 3.5 Integration testing and acceptance

Mark a subphase complete only when its API integration and acceptance tests have been verified.

For each completed subphase record:

- Features implemented.
- Files created.
- Files modified.
- API endpoints integrated.
- Request schemas verified.
- Response contracts verified.
- Role permissions verified.
- Tests performed.
- Test results.
- Known issues.
- Remaining work.

### API integration record

Add a Phase 3 API table:

| Feature | Method | Endpoint | Contract verified | Integrated | Tested |
|---|---|---|---|---|---|

Record only real endpoints.

Do not enter invented endpoint names.

### Architecture decisions

Document:

- Dashboard data aggregation strategy.
- Readiness data source.
- Career-role query strategy.
- Career-path query and mutation strategy.
- Algorithm value mapping.
- Career-path result rendering.
- What-if baseline isolation.
- Role restrictions.
- Any additional shared components.

### Known issues

Record unresolved issues accurately.

Important: Phase 2's live authenticated Supabase end-to-end testing is still pending in the existing tracker.

Do not change its status to fully tested unless those tests have actually been performed.

### Phase overview

Update the Phase 3 status only when its acceptance criteria are met.

Keep future phases marked Not started.

---

# 16. PROMPT MANAGEMENT

The project has a root-level `prompts/` directory.

Save this prompt as:

`prompts/PHASE_03_IMPLEMENTATION.md`

Keep the existing Phase 2 prompt.

Future prompts will be stored in the same directory.

Do not generate Phase 4–11 prompts now.

---

# 17. EXECUTION ORDER

Implement Phase 3 in this order:

1. Inspect project and read all references.
2. Inspect the dashboard/readiness API contracts.
3. Implement student dashboard.
4. Verify career-role endpoint and implement role selector.
5. Verify career-path schemas and implement search.
6. Implement algorithm comparison.
7. Discover and verify what-if endpoint and permissions.
8. Implement what-if analysis if supported.
9. Integrate routes and navigation.
10. Run tests, lint and build.
11. Update implementation tracker.
12. Provide final implementation report.

Work in controlled subphases.

Do not build all features in one large component.

If a backend endpoint or schema is unclear, inspect the source and OpenAPI documentation before implementation.

If a required backend capability does not exist, document the limitation and continue with the other independently implementable features.

Do not modify the backend.

---

# 18. FINAL ACCEPTANCE CRITERIA

Phase 3 is complete only when:

- Student dashboard displays real backend information.
- Readiness values are not calculated or fabricated in React.
- Profile completion is clearly distinguished from official readiness.
- Next-action cards use actual profile data.
- Career roles are fetched from the backend.
- Role selection uses actual `role_slug`.
- Career path search uses the verified request schema.
- Supported algorithm values match backend values exactly.
- Career path results are rendered from server response.
- Algorithm comparison uses the actual comparison endpoint.
- No search algorithm is reimplemented in the frontend.
- What-if analysis uses the actual backend capability, if available.
- What-if baseline remains unchanged.
- Simulation data is never automatically saved to the student's profile.
- Role restrictions are enforced in the frontend.
- Backend authorization errors are handled.
- Loading, empty, error and success states are implemented.
- Desktop and mobile layouts work.
- No fake data is used.
- No backend files have been modified.
- Existing Phase 0–2 functionality remains intact.
- Build and lint checks pass.
- Implementation tracker is updated accurately.
- The Phase 3 prompt is saved in the prompts folder.

---

# 19. FINAL IMPLEMENTATION REPORT

After implementation, provide:

1. Phase 3 completion status.
2. Features implemented.
3. Files created.
4. Files modified.
5. API endpoints integrated.
6. Request and response contracts verified.
7. Supported algorithm values verified.
8. Role permissions tested.
9. What-if endpoint availability and implementation status.
10. Tests performed and results.
11. Build and lint status.
12. Known issues and pending live tests.
13. Confirmation that backend files were not modified.
14. Confirmation that the implementation tracker was updated.
15. Confirmation that this prompt was saved at `prompts/PHASE_03_IMPLEMENTATION.md`.

Do not claim that untested functionality works.

**Start by inspecting the existing project, the Phase 2 implementation tracker, and both reference documents. Then implement Phase 3 in the specified order.**