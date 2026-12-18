# TALENTIQ — PHASE 04 IMPLEMENTATION
## ML Predictions, Attrition Demo & Prediction History

You are the frontend implementation agent for TalentIQ.

Your task is to implement Phase 4 completely inside the existing `TALENTIQ_Frontend` repository.

You are working with Hydrogen 4 in Antigravity.

Follow the existing architecture, the original frontend specification, actual backend API contracts, and the implementation tracker.

Do not begin coding before inspecting the existing project.

---

# 1. REQUIRED PROJECT REFERENCES

Read these files first:

1. `Main references/TalentIQ_Frontend_Implementation_Specification.docx`
2. `Main references/TalentIQ_Backend_Technical_Reference_for_Claude.docx`
3. `docs/implementation/IMPLEMENTATION_TRACKER.md`
4. `prompts/PHASE_02_IMPLEMENTATION.md`
5. `prompts/PHASE_03_IMPLEMENTATION.md`

Also inspect the current frontend source code and the backend API source if the backend repository is available in the workspace.

The actual FastAPI source and OpenAPI specification are authoritative for request models, response structures, endpoint permissions and query parameters.

Do not assume that the reference documents are more current than the actual backend.

---

# 2. PROJECT CONTEXT

### Frontend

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

### Backend

- Python FastAPI
- Supabase PostgreSQL
- Supabase Auth
- Scikit-learn ML pipelines

### API base URL

`http://127.0.0.1:8000/api/v1`

### Existing phases

Phase 0: Foundation and API setup — completed.

Phase 1: Authentication and application shell — completed.

Phase 2: Profile, academic profile, skills and verification — implemented; live authenticated E2E QA pending.

Phase 3: Dashboard, career readiness, career path and placement what-if — implemented; live authenticated E2E QA pending.

Phase 4: ML predictions and prediction history — not started.

Preserve all existing functionality.

---

# 3. NON-NEGOTIABLE RULES

## Rule 1 — No backend modifications

This is a frontend-only phase.

DO NOT:

- Modify FastAPI source code.
- Modify backend route handlers.
- Modify Pydantic models.
- Modify ML services.
- Modify model artifacts.
- Modify model training code.
- Modify Supabase tables.
- Modify SQL migrations.
- Modify backend environment variables.
- Add backend endpoints.
- Change prediction algorithms.
- Change model thresholds or behavior.

If a backend issue prevents integration, document it. Do not attempt to fix it by changing backend code.

## Rule 2 — Schema-driven forms

Both prediction forms must be generated from their backend schema endpoints.

Do not hardcode the entire model form as a fixed collection of guessed inputs.

Use the schema returned by:

- GET `/placement/schema`
- GET `/attrition/schema`

The actual schema response must determine the available fields, labels, types, constraints, defaults and options wherever these are supplied.

Use the exact Pydantic request models as a validation boundary.

## Rule 3 — Backend owns ML execution

React must not:

- Load `.joblib` models.
- Reimplement Logistic Regression.
- Calculate model probabilities.
- Calculate prediction labels.
- Calculate top factors.
- Calculate model confidence.
- Reproduce feature engineering.
- Modify model output.
- Generate fake prediction results.

React only collects input, sends the request and displays the backend response.

## Rule 4 — No fabricated data

Never use:

- Static prediction results.
- Fake model probabilities.
- Fake prediction history.
- Fake model metadata.
- Invented model accuracy.
- Hardcoded historical records.

If an API returns no records, show an empty state.

## Rule 5 — Preserve existing architecture

Reuse:

- Existing Axios client.
- Existing API response utilities.
- Existing API error normalization.
- Existing AuthProvider.
- Existing React Router.
- Existing RequireRole component.
- Existing TanStack Query setup.
- Existing toast provider.
- Existing download helper.
- Existing shared UI components.
- Existing AppShell.

Do not create duplicate infrastructure.

## Rule 6 — No direct database access

Application data must go through FastAPI.

Do not query Supabase tables directly from React.

Supabase JS is used for authentication/session handling only.

---

# 4. PHASE 4 SCOPE

Phase 4 contains five subphases:

| Subphase | Feature |
|---|---|
| 4.1 | Placement prediction |
| 4.2 | Attrition prediction demonstration |
| 4.3 | Prediction history, filters and pagination |
| 4.4 | Prediction detail, deletion and CSV export |
| 4.5 | Model metadata, integration and acceptance testing |

Implement in this order.

---

# 5. SUBPHASE 4.1 — PLACEMENT PREDICTION

## Objective

Build a complete placement prediction experience for permitted users.

The student provides the required academic and career-related information, submits it to the existing ML backend and views the prediction result.

### Backend endpoints

GET `/placement/schema`

POST `/placement/predict`

### Backend permissions

The backend reference identifies:

- student
- placement_officer
- admin

Verify the actual route-level permissions before implementing.

Do not assume a frontend role is authorized merely because a navigation item exists.

## A. Schema loading

Before rendering the placement form, call:

GET `/placement/schema`

Requirements:

1. Fetch schema metadata through the existing Axios client.
2. Display a loading state while retrieving the schema.
3. Handle schema-loading failures.
4. Parse the actual response structure.
5. Generate form controls from backend schema metadata.
6. Use backend-provided labels, types, constraints, defaults and options where available.
7. Preserve the backend's field names exactly.
8. Do not send additional properties that the backend does not accept.

Do not display a blank form and allow submission before schema loading has completed.

If schema retrieval fails, show an error state and a retry action.

## B. Placement request model

The backend technical reference documents `PlacementPredictRequest` with these fields:

| Field | Type | Constraint |
|---|---|---|
| `cgpa` | float | 0–10 |
| `internships` | integer | 0–10 |
| `projects` | integer | 0–20 |
| `certifications` | integer | 0–20 |
| `aptitude_score` | integer | 0–100 |
| `soft_skills_rating` | float | 0–5 |
| `extracurricular_activities` | Literal | Yes / No |
| `placement_training` | Literal | Yes / No |

These are reference constraints, not permission to bypass the actual schema endpoint.

Verify the exact Pydantic model in the backend before finalizing Zod validation.

Important:

- CGPA uses a 0–10 scale.
- Do not convert CGPA to a 4.0 scale.
- Do not silently round floating-point values.
- Do not convert empty fields to zero.
- Do not submit string values where numeric values are required.
- Use exact `Yes` and `No` values.

## C. Form design

Create a professional placement prediction form.

Organize the fields into sensible groups where appropriate.

For example:

- Academic performance.
- Practical experience.
- Skills and aptitude.
- Career preparation.

These are UI groupings only. Do not change the API payload structure.

Use appropriate controls:

- Number inputs for numeric fields.
- Select or radio controls for enumerated fields.
- Clear labels and validation messages.
- Range information when supplied by the schema.

Show the exact field name only where useful for debugging; keep the normal interface user-friendly.

## D. Submission

Submit the exact validated request body to:

POST `/placement/predict`

Requirements:

- Use the existing API client.
- Prevent accidental duplicate submissions.
- Display a submission loading state.
- Preserve form values when the request fails.
- Handle 401, 403, 422, 429, 503 and 500 responses.
- Display backend validation errors against the corresponding fields where possible.

Do not send any fields that are not part of `PlacementPredictRequest`.

## E. Placement result

Render the actual response from the backend.

The specification identifies the following possible result information:

- Predicted label.
- Probability.
- Top factors.
- Warnings.
- Model version.

Inspect the actual response model and display only returned fields.

### Result presentation

Use a clear result layout:

1. Prediction result.
2. Probability information, if returned.
3. Important contributing factors, if returned.
4. Warnings.
5. Model information, if returned.
6. Disclaimer.

Do not:

- Convert a probability into a guarantee.
- Describe probability as certainty.
- Invent a placement percentage.
- Invent explanations for model decisions.
- Claim that a student will definitely get a job.

### Mandatory disclaimer

Display this disclaimer near the prediction result and make it persistently visible on the placement prediction page:

"Placement predictions are statistical estimates based on historical training data. They do not guarantee employment or placement outcomes."

### Out-of-range warnings

The backend may return warnings when input values are outside the model's training range.

Display warnings clearly.

Do not hide warnings behind a tooltip.

Do not suppress them because the prediction result looks positive.

Do not invent additional warnings in the frontend.

## F. Result state

After a successful prediction:

- Display the result.
- Preserve the submitted input values.
- Provide a clear option to run another prediction.
- Keep the previous result visible until the next successful request or an explicit reset.

Do not assume that every prediction is saved in history.

History persistence depends on backend consent-aware behavior.

---

# 6. SUBPHASE 4.2 — ATTRITION PREDICTION DEMONSTRATION

## Objective

Build an attrition prediction demonstration interface using the existing backend model.

This is a demonstration feature, not an HR decision-making tool.

### Backend endpoints

GET `/attrition/schema`

POST `/attrition/predict`

### Critical access verification

The backend technical reference lists these routes as having no bearer dependency detected.

However, the frontend implementation specification explicitly instructs the frontend developer to inspect `_check_attrition_access` and confirm exact access behavior.

Therefore:

1. Inspect `app/api/v1/attrition.py`.
2. Inspect `_check_attrition_access`.
3. Inspect any dependencies or helper functions it invokes.
4. Confirm whether the schema endpoint requires authentication.
5. Confirm whether the prediction endpoint requires authentication.
6. Confirm whether a specific user role, configuration flag, or demo-access setting is required.
7. Confirm whether rate limiting or other access restrictions apply.
8. Record the actual access behavior in the tracker.

Do not assume that an endpoint is safe to expose as an unrestricted public feature merely because its route has no bearer dependency.

Do not bypass backend access restrictions.

## A. Schema-driven form

Call:

GET `/attrition/schema`

Generate the form from the actual backend schema response.

Requirements:

- Render available fields dynamically.
- Respect field types.
- Respect integer and numeric ranges.
- Respect Literal/enum choices.
- Respect required and optional fields.
- Respect defaults.
- Preserve exact API property names.
- Handle schema-loading errors.
- Do not submit until schema loading succeeds.

## B. Attrition request model

The backend technical reference documents the following `AttritionPredictRequest` fields.

Verify all fields against the actual backend Pydantic model before implementation.

| Field | Type / constraint |
|---|---|
| `age` | Integer, 18–65 |
| `education` | Integer, 1–5 |
| `education_field` | Life Sciences, Medical, Marketing, Technical Degree, Other, Human Resources |
| `department` | Research & Development, Sales, Human Resources |
| `job_role` | Sales Executive, Research Scientist, Laboratory Technician, Manufacturing Director, Healthcare Representative, Manager, Sales Representative, Research Director, Human Resources |
| `job_level` | Integer, 1–5 |
| `business_travel` | Non-Travel, Travel_Rarely, Travel_Frequently |
| `over_time` | Yes / No |
| `distance_from_home` | Integer, 0–100 |
| `monthly_income` | Integer, 0–50000 |
| `daily_rate` | Integer, 0–5000 |
| `hourly_rate` | Integer, 0–500 |
| `monthly_rate` | Integer, 0–50000 |
| `percent_salary_hike` | Integer, 0–100 |
| `stock_option_level` | Integer, 0–3 |
| `total_working_years` | Integer, 0–50 |
| `num_companies_worked` | Integer, 0–20 |
| `years_at_company` | Integer, 0–50 |
| `years_in_current_role` | Integer, 0–50 |
| `years_since_last_promotion` | Integer, 0–50 |
| `years_with_curr_manager` | Integer, 0–50 |
| `training_times_last_year` | Integer, 0–20 |
| `environment_satisfaction` | Integer, 1–4 |
| `job_involvement` | Integer, 1–4 |
| `job_satisfaction` | Integer, 1–4 |
| `relationship_satisfaction` | Integer, 1–4 |
| `work_life_balance` | Integer, 1–4 |
| `performance_rating` | Integer, 1–4 |

The schema endpoint and actual Pydantic model remain authoritative.

Do not blindly copy this table into the form if the backend has changed.

## C. Form organization

Use clear sections such as:

- Personal information.
- Education and job information.
- Compensation information.
- Work experience.
- Workplace satisfaction.
- Performance and training.

These are presentation groups only.

Use backend-defined fields and values.

Avoid creating an intimidating single-column form containing every input without organization.

Use responsive multi-column layouts where appropriate.

## D. Attrition submission

Submit the exact validated request body to:

POST `/attrition/predict`

Use the same loading, validation, error and duplicate-submission protection used for placement prediction.

## E. Attrition result

Display actual returned fields.

Inspect the backend response before designing the result.

Possible information includes:

- Predicted label.
- Probability.
- Top factors.
- Warnings.
- Model version.

Display only returned information.

Never present the output as an HR decision or an instruction to dismiss, retain, hire, promote, or penalize an employee.

### Mandatory disclaimer

Display this disclaimer prominently before submission and alongside results:

"This attrition model is for demonstration and educational purposes only. It must not be used for employment, hiring, termination, promotion, or other HR decisions."

The disclaimer must remain visible.

## F. Demonstration context

Make it clear that this is a demonstration of an ML model.

Do not present the output as a real employee assessment.

Do not imply that the model can reliably determine an individual employee's intentions.

Do not create a real employee database or save employee records through unrelated APIs.

Do not add bulk employee prediction features.

Do not invent employee examples or results.

---

# 7. SUBPHASE 4.3 — PREDICTION HISTORY

## Objective

Build a prediction history page where users can inspect their own saved prediction records.

### Endpoints

GET `/predictions`

Query parameters documented by the backend technical reference:

- `type`
- `date_from`
- `date_to`
- `page`
- `page_size`

The frontend specification describes filtering by type, from, to, page and page_size.

The actual backend route and OpenAPI schema must determine the final parameter names.

Do not send unsupported query parameters.

### A. History page

Create a dedicated prediction history page.

Suggested route:

`/app/predictions/history`

Follow existing routing conventions if they differ.

The page should display:

- Prediction type.
- Prediction ID or other backend identifier.
- Prediction date.
- Predicted label.
- Relevant summary fields.
- Model version, if returned.
- Action to view details.
- Action to delete, where supported.

Only display fields that are returned by the backend.

Do not fabricate a timestamp or prediction label.

### B. Prediction type filter

Allow users to filter history by the exact supported prediction type values.

Inspect the backend route to determine the valid query values.

Do not assume values without checking.

Provide an All option that omits the filter rather than sending an invented enum.

### C. Date filters

Provide:

- Start date.
- End date.

Use the exact backend query parameter names.

Validate that the start date does not occur after the end date.

Do not change the date to a different timezone without understanding the backend contract.

When no date is selected, omit that query parameter.

### D. Pagination

Use backend pagination metadata.

The backend success envelope commonly provides:

`meta: { page, page_size, total }`

Verify the actual predictions endpoint response.

Requirements:

- Display current page.
- Display page size.
- Display total records if returned.
- Previous and next controls.
- Disable controls appropriately.
- Preserve active filters while changing pages.
- Reset to page 1 when filters change.
- Use the backend's supported page-size constraints.

Do not fetch every prediction record and paginate locally.

Do not calculate total pages using fabricated totals.

### E. Empty and error states

Provide separate states for:

- Initial loading.
- No prediction records.
- No matching filter results.
- Network error.
- Unauthorized access.
- Server error.

If there are no records, explain that prediction history depends on backend persistence and user consent settings where applicable.

Do not create fake records to fill the table.

---

# 8. SUBPHASE 4.4 — PREDICTION DETAIL, DELETE AND CSV EXPORT

## A. Prediction detail

### Endpoint

GET `/predictions/{prediction_id}`

Create a prediction detail page or detail panel.

Suggested route:

`/app/predictions/history/:predictionId`

Display actual returned information, where available:

- Prediction type.
- Prediction date.
- Predicted label.
- Probability.
- Input data.
- Top factors.
- Warnings.
- Model ID.
- Model version.
- Other returned metadata.

Do not assume the detail response is identical to the history-list item.

Inspect its actual response model.

Handle:

- 401 unauthenticated.
- 403 forbidden.
- 404 record not found.
- 422 invalid identifier, if applicable.
- 500 server failure.

Do not display raw internal errors.

### Record ownership

The backend is responsible for determining whether a prediction belongs to the current user.

Never rely on client-side ID checks as an authorization mechanism.

Never attempt to access another user's prediction.

Do not fetch prediction records through Supabase directly.

## B. Delete prediction

### Endpoint

DELETE `/predictions/{prediction_id}`

Provide a delete action on history items and the detail view.

Requirements:

1. Show a confirmation dialog.
2. Explain that deletion removes the selected prediction record.
3. Call the exact backend endpoint.
4. Show success or failure using the existing toast system.
5. Invalidate relevant prediction history queries.
6. Refresh or close the detail view appropriately.
7. Handle 404 and 403 responses correctly.

Do not delete a record from the UI before the backend confirms success.

Do not create a bulk-delete operation.

Do not invent a restore feature.

## C. CSV export

### Endpoint

GET `/predictions/export`

Create a clear Export CSV action.

Requirements:

1. Use the existing Axios API client.
2. Request the file using the existing Blob response convention.
3. Preserve the Blob response rather than passing it through the normal JSON response unwrapping.
4. Use the existing download helper.
5. Derive the filename from `Content-Disposition` where available.
6. Provide a sensible fallback filename only if the backend does not provide one.
7. Show loading and error states.
8. Do not render the CSV contents as JSON.
9. Do not generate a CSV from currently loaded frontend rows as a replacement for the backend export.

Inspect the actual export route to determine whether it supports query filters.

The reference documents identify no export query parameters. Therefore, do not assume that the current page's filters automatically apply to export.

If export supports no filters, clearly communicate that the export follows backend behavior.

---

# 9. SUBPHASE 4.5 — MODEL METADATA

## Endpoint

GET `/models`

This endpoint is available to authenticated users according to the backend reference.

## Objective

Provide a small model-information section where useful.

Display only information actually returned by the endpoint, such as:

- Model name.
- Model type.
- Version.
- Status.
- Other metadata.

Inspect the exact response structure first.

Do not hardcode model accuracy or training statistics into the interface as though they were live API values.

If the model registry provides useful information, show it in a model-information panel.

If the endpoint returns no useful metadata for the current user's workflow, do not create an unnecessary model dashboard.

Do not confuse model metadata with a prediction result.

---

# 10. FILE AND ARCHITECTURE ORGANIZATION

Inspect existing feature folders before creating new ones.

Use the project's current naming conventions.

Suggested structure:

`src/features/placement/`

- api/
- hooks/
- schemas/
- components/
- pages/

`src/features/attrition/`

- api/
- hooks/
- schemas/
- components/
- pages/

`src/features/predictions/`

- api/
- hooks/
- components/
- pages/

Suggested files:

### Placement

- `placement.api.js`
- `placementKeys.js`
- `usePlacement.js`
- `placement.schema.js`
- `PlacementPredictionForm.jsx`
- `PlacementPredictionResult.jsx`
- `PlacementDisclaimer.jsx`
- `PlacementPredictionPage.jsx`

### Attrition

- `attrition.api.js`
- `attritionKeys.js`
- `useAttrition.js`
- `attrition.schema.js`
- `AttritionPredictionForm.jsx`
- `AttritionPredictionResult.jsx`
- `AttritionDisclaimer.jsx`
- `AttritionPredictionPage.jsx`

### Predictions

- `predictions.api.js`
- `predictionsKeys.js`
- `usePredictions.js`
- `PredictionHistoryFilters.jsx`
- `PredictionHistoryTable.jsx`
- `PredictionDetailView.jsx`
- `PredictionDeleteDialog.jsx`
- `PredictionExportButton.jsx`
- `ModelMetadataCard.jsx`
- `PredictionHistoryPage.jsx`
- `PredictionDetailPage.jsx`

These are suggested names, not mandatory if the project already has an equivalent structure.

Do not create unnecessary files.

Do not put every feature into one component.

---

# 11. API AND QUERY ARCHITECTURE

All API requests must use the shared Axios client.

Suggested API functions:

### Placement

- `getPlacementSchema()`
- `predictPlacement(payload)`

### Attrition

- `getAttritionSchema()`
- `predictAttrition(payload)`

### Prediction history

- `getPredictions(params)`
- `getPredictionById(predictionId)`
- `deletePrediction(predictionId)`
- `exportPredictions()`

### Model registry

- `getModels()`

Use feature-scoped TanStack Query keys:

- `placementKeys`
- `attritionKeys`
- `predictionsKeys`
- `modelsKeys`

Use query hooks and mutations according to existing conventions.

### Important cache rules

- Schema metadata can be cached appropriately.
- Prediction results must not overwrite profile or academic-profile cache data.
- Deleting a prediction must invalidate the history query.
- Deleting a prediction must invalidate the corresponding detail query.
- Filters must be included in history query keys.
- Page number and page size must be included in history query keys.
- Do not store sensitive prediction data in browser local storage.
- Do not duplicate session tokens.

### API response handling

Use the existing success-envelope and error-normalization utilities.

Preserve Blob responses for CSV downloads.

Do not build a second response-unwrapping implementation.

---

# 12. VALIDATION AND FORM GENERATION

The backend schema endpoints are the primary source for dynamic form configuration.

Create a reusable schema-to-field rendering approach only if it is practical and does not overcomplicate the project.

Support the field types actually returned by the backend.

Potential control types include:

- Integer.
- Number.
- String.
- Boolean.
- Enum/Literal.
- Optional fields.
- Fields with defaults.
- Fields with minimum and maximum values.

Do not assume every possible JSON Schema feature is required.

Implement the actual schema features returned by TalentIQ.

### Zod validation

Create validation schemas aligned with actual Pydantic models.

The form must validate before submission.

Important numeric behavior:

- Blank numeric fields must not become zero accidentally.
- Integer fields must remain integers.
- Float fields must remain numeric.
- Min/max constraints must match the backend.
- Enum values must match exactly.
- Optional fields must preserve backend optional behavior.
- Extra properties must not be submitted.

The backend remains the final validation authority.

---

# 13. USER EXPERIENCE AND DESIGN

TalentIQ must retain its existing visual design system.

### Design direction

- Professional SaaS interface.
- Clean layouts.
- Minimal visual noise.
- Consistent typography.
- Clear labels.
- Appropriate spacing.
- Responsive cards and tables.
- Accessible controls.

Avoid:

- Excessive gradients.
- Glassmorphism.
- Generic AI graphics.
- Fake charts.
- Decorative model statistics.
- Excessive animation.
- Unnecessary modal dialogs.

### Prediction pages

Each prediction page should clearly separate:

1. Page title and explanation.
2. Disclaimer.
3. Input form.
4. Submission state.
5. Result.
6. Model information, if useful.

Do not make the disclaimer visually hidden or difficult to find.

### History page

Use a clean table on desktop and a responsive card/list layout on mobile where appropriate.

Include:

- Filter controls.
- Record summary.
- Pagination.
- Detail navigation.
- Delete action.
- CSV export.

Avoid horizontal overflow.

### Accessibility

- Labels must be associated with inputs.
- Error messages must be readable.
- Buttons must have clear labels.
- Focus states must remain visible.
- Keyboard navigation must work.
- Do not use color alone to communicate positive or negative results.

---

# 14. NAVIGATION AND ROLE ACCESS

Inspect existing AppShell navigation and routing.

Do not rebuild the shell.

Suggested routes:

- `/app/placement/predict`
- `/app/attrition/demo`
- `/app/predictions/history`
- `/app/predictions/history/:predictionId`

Follow existing route naming conventions if they differ.

### Placement

Backend reference roles:

- student
- placement_officer
- admin

Verify actual permissions.

### Attrition

Determine exact access behavior by inspecting `_check_attrition_access` and the actual routes.

Do not assume the attrition route is restricted to the same roles as placement.

### Prediction history

Backend reference indicates authenticated access.

Verify whether the current user can only retrieve their own records and how the backend enforces ownership.

### Frontend guards

Use existing `RequireRole` and authentication guards.

Hide inaccessible navigation items.

Protect frontend routes.

The backend remains the final authorization authority.

Do not create a new authorization system.

---

# 15. TESTING REQUIREMENTS

Test all Phase 4 functionality.

## Placement prediction

- Schema endpoint loads.
- Dynamic form renders correctly.
- Exact request fields are used.
- Numeric boundaries are validated.
- Empty numeric fields are handled correctly.
- Enum values are exact.
- Prediction request succeeds against the backend.
- Result uses actual returned values.
- Warnings are displayed.
- Disclaimer is visible.
- Failed requests preserve form inputs.
- Unauthorized access is handled.

## Attrition prediction

- Access requirements are verified.
- Schema endpoint loads.
- Dynamic form renders correctly.
- Exact request fields and enum values are used.
- Numeric boundaries are validated.
- Prediction request uses exact payload.
- Result uses actual returned values.
- Mandatory disclaimer is visible.
- No employment decision language is used.
- Backend access restrictions are respected.

## Prediction history

- History loads.
- Type filter works.
- Date filters work.
- Pagination works.
- Filters persist when changing pages.
- Empty state works.
- Error state works.
- No unsupported query parameters are sent.
- Records belong to the authenticated user according to backend behavior.

## Prediction detail

- Detail endpoint loads.
- Actual response fields render.
- Missing optional values do not break the page.
- 404 and 403 are handled.
- No raw backend exception is exposed.

## Prediction deletion

- Confirmation is shown.
- Backend deletion is called.
- UI updates only after success.
- Relevant queries are invalidated.
- Failure does not incorrectly remove the row.

## CSV export

- Export request succeeds.
- Blob is preserved.
- Download starts.
- Filename is handled.
- Errors are displayed.

## Model metadata

- Model registry endpoint loads.
- Returned metadata renders correctly.
- Empty metadata is handled.
- No fabricated statistics appear.

## Technical checks

Run the existing project scripts:

`npm run build`

Run the lint command defined in `package.json`.

Run available tests.

Fix all issues introduced by Phase 4.

Do not disable lint rules to hide errors.

Do not claim live API testing if only static inspection or mocked tests were performed.

---

# 16. IMPLEMENTATION TRACKER — MANDATORY

Update:

`docs/implementation/IMPLEMENTATION_TRACKER.md`

Preserve all Phase 0, Phase 1, Phase 2 and Phase 3 information.

Do not replace the tracker with a new document.

Add the following Phase 4 checklist:

- [ ] 4.1 Placement prediction
- [ ] 4.2 Attrition prediction demonstration
- [ ] 4.3 Prediction history, filters and pagination
- [ ] 4.4 Prediction detail, deletion and CSV export
- [ ] 4.5 Model metadata, integration and acceptance

Mark items complete only when the relevant implementation and contract checks have passed.

For each subphase, document:

- Features implemented.
- Files created.
- Files modified.
- API endpoints integrated.
- Request schemas verified.
- Response contracts verified.
- Access permissions verified.
- Validation behavior.
- Tests performed.
- Test results.
- Known issues.
- Remaining live integration work.

### API integration record

Add a Phase 4 API table:

| Feature | Method | Endpoint | Contract verified | Integrated | Tested |
|---|---|---|---|---|---|

Include only real endpoints.

Record the correct request query parameter names.

### Architecture decisions

Document:

- Dynamic schema-to-form strategy.
- Placement form validation.
- Attrition access behavior.
- Prediction result rendering.
- Prediction history query strategy.
- Pagination and filter handling.
- Prediction detail behavior.
- Deletion and cache invalidation.
- Blob download handling.
- Model metadata usage.
- Role restrictions.

### Known issues

Keep unresolved backend or live-integration limitations documented.

Do not silently mark a blocked feature complete.

### Previous phases

Phase 2 and Phase 3 currently have live authenticated browser E2E testing pending.

Preserve these statuses unless actual live tests are performed.

Do not modify previous phase completion records simply to make the tracker appear fully complete.

---

# 17. PROMPT MANAGEMENT

Save this prompt at:

`prompts/PHASE_04_IMPLEMENTATION.md`

Keep all existing phase prompts.

Do not generate Phase 5–11 prompts now.

---

# 18. EXECUTION ORDER

Implement in this exact order:

1. Read all project references and implementation tracker.
2. Inspect current feature architecture and shared components.
3. Inspect placement schema and request/response contracts.
4. Implement placement schema-driven form.
5. Implement placement prediction result.
6. Inspect attrition route and `_check_attrition_access`.
7. Inspect attrition schema and request/response contracts.
8. Implement attrition demonstration form and result.
9. Inspect prediction history query parameters and pagination response.
10. Implement history list, filters and pagination.
11. Implement prediction detail.
12. Implement deletion with confirmation.
13. Implement CSV export using the existing Blob helper.
14. Inspect and implement useful model metadata.
15. Integrate routes and navigation.
16. Run validation, lint, tests and build.
17. Update the implementation tracker.
18. Provide the final implementation report.

Work in controlled subphases.

Do not create the entire phase in one giant component.

If a backend capability is unavailable or its contract cannot be verified, document the blocker and continue with independently implementable features.

Never modify the backend.

---

# 19. FINAL ACCEPTANCE CRITERIA

Phase 4 is complete only when:

- Placement schema is fetched from the backend.
- Placement form is generated from backend schema metadata.
- Placement request matches the exact Pydantic model.
- Placement result displays actual backend output.
- Placement warnings are visible.
- Placement disclaimer is visible.
- Attrition schema is fetched from the backend.
- Attrition access restrictions have been inspected and respected.
- Attrition form uses backend-defined fields and options.
- Attrition request matches the exact Pydantic model.
- Attrition result displays actual backend output.
- Attrition disclaimer is prominently visible.
- No employment decision recommendation is made.
- Prediction history is implemented.
- Supported filters use exact backend query parameters.
- Pagination uses backend metadata.
- Prediction detail uses the real detail endpoint.
- Delete uses the real delete endpoint and confirmation.
- CSV export downloads a real backend-generated file.
- Model metadata is displayed only when useful and returned by the API.
- No fake prediction data is used.
- No ML algorithm is implemented in React.
- Role and access restrictions are respected.
- No backend files have been modified.
- Existing Phase 0–3 functionality remains intact.
- Build and lint checks pass.
- Implementation tracker is updated accurately.
- Phase 4 prompt is saved in the prompts folder.

---

# 20. FINAL IMPLEMENTATION REPORT

After implementation, provide:

1. Phase 4 completion status.
2. Placement prediction implementation details.
3. Attrition demonstration implementation details.
4. Attrition access behavior discovered.
5. Prediction history implementation details.
6. Filters and pagination behavior.
7. Prediction detail and deletion behavior.
8. CSV export implementation details.
9. Model metadata implementation status.
10. Files created.
11. Files modified.
12. API endpoints integrated.
13. Request and response contracts verified.
14. Role/access permissions verified.
15. Tests performed and results.
16. Build and lint status.
17. Known issues and pending live tests.
18. Confirmation that backend files were not modified.
19. Confirmation that the implementation tracker was updated.
20. Confirmation that this prompt was saved at `prompts/PHASE_04_IMPLEMENTATION.md`.

Do not claim untested functionality works.

Do not mark Phase 4 fully completed if any required feature is only partially implemented.

**Start by inspecting the existing project, the Phase 3 implementation tracker, the frontend specification and the backend technical reference. Then implement Phase 4 in the specified order.**