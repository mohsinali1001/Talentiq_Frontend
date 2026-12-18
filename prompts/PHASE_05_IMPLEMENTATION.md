# TALENTIQ — PHASE 05 IMPLEMENTATION
## Resume Studio & AI Career Coach

You are the frontend implementation agent for TalentIQ.

Your task is to implement Phase 5 completely inside the existing `TALENTIQ_Frontend` repository.

You are working with Hydrogen 4 in Antigravity.

This phase focuses on resume preparation, ATS analysis, AI-powered resume bullet improvement and an AI career coach.

Follow the existing architecture, design system, backend technical reference, frontend specification and implementation tracker.

Do not begin coding before inspecting the existing project.

---

# 1. REQUIRED PROJECT REFERENCES

Read these files first:

1. `Main references/TalentIQ_Frontend_Implementation_Specification.docx`
2. `Main references/TalentIQ_Backend_Technical_Reference_for_Claude.docx`
3. `docs/implementation/IMPLEMENTATION_TRACKER.md`
4. `prompts/PHASE_02_IMPLEMENTATION.md`
5. `prompts/PHASE_03_IMPLEMENTATION.md`
6. `prompts/PHASE_04_IMPLEMENTATION.md`

Inspect the existing frontend source code.

If the backend repository is available in the workspace, inspect the actual FastAPI source files for resume and coach routes, request models, response models and service behavior.

Use the running FastAPI `/docs` endpoint when available.

The actual backend source and runtime OpenAPI specification are authoritative.

Do not guess request fields, response properties, validation limits or endpoint behavior.

---

# 2. PROJECT CONTEXT

## Frontend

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

## Backend

- Python FastAPI
- Supabase PostgreSQL
- Supabase Auth
- AI-powered resume and career assistance services

## API base URL

`http://127.0.0.1:8000/api/v1`

## Completed phases

- Phase 0 — Foundation and API setup.
- Phase 1 — Authentication and application shell.
- Phase 2 — Profile, academic profile, skills and verification.
- Phase 3 — Dashboard, career readiness and career path.
- Phase 4 — ML predictions and prediction history.

Phase 5 is the current implementation phase.

Preserve all existing functionality.

---

# 3. NON-NEGOTIABLE RULES

## Rule 1 — Absolutely no backend changes

This is a frontend-only implementation phase.

DO NOT:

- Modify FastAPI source code.
- Modify API route handlers.
- Modify Pydantic request models.
- Modify Pydantic response models.
- Modify AI services.
- Modify prompt templates on the backend.
- Modify backend validation.
- Modify Supabase tables.
- Modify database migrations.
- Modify backend environment variables.
- Add new backend endpoints.
- Change existing API behavior.
- Change authentication behavior.

If an API limitation prevents a feature from working, document it as a blocker.

Do not attempt to solve it by modifying the backend.

## Rule 2 — Existing API only

Use only these endpoints for Phase 5:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/resume/parse` | Upload and parse a PDF resume |
| POST | `/resume/parse-text` | Parse pasted resume text |
| POST | `/resume/ats-score` | Score resume against a job |
| POST | `/coach/improve-bullet` | Improve one resume bullet |
| POST | `/coach/chat` | Send a career coach message |

All requests must use the existing authenticated Axios client.

Do not invent additional endpoints.

## Rule 3 — No direct Supabase data operations

Do not query Supabase tables directly from React.

All application data and AI operations must go through FastAPI.

Supabase JS remains responsible for authentication/session handling.

## Rule 4 — Generated content must never be auto-applied

AI-generated content is a suggestion.

Never automatically:

- Replace the user's original resume.
- Update the user's profile.
- Replace existing resume bullets.
- Submit generated content to an external job application.
- Publish generated content.
- Save generated content permanently without an existing supported backend operation.

The user must explicitly review and copy any generated content.

## Rule 5 — No fabricated AI output

Do not create:

- Fake ATS scores.
- Fake resume analysis.
- Fake extracted resume information.
- Fake bullet improvements.
- Fake coach replies.
- Fake conversation history.
- Fake job descriptions.
- Fake skill matches.

Every displayed AI result must originate from the backend response.

## Rule 6 — Preserve architecture

Reuse:

- Shared Axios client.
- Existing response unwrapping utilities.
- Existing error normalization.
- Existing AuthProvider.
- Existing TanStack Query configuration.
- Existing toast system.
- Existing layout and navigation.
- Existing reusable form components.
- Existing button, card, input and dialog components.

Do not create duplicate infrastructure.

---

# 4. PHASE 5 SCOPE

Phase 5 contains five subphases:

| Subphase | Feature |
|---|---|
| 5.1 | PDF resume upload and parsing |
| 5.2 | Raw resume text parsing |
| 5.3 | ATS resume-to-job scoring |
| 5.4 | AI resume bullet improvement |
| 5.5 | AI career coach chat and integration QA |

Implement these in order.

---

# 5. SUBPHASE 5.1 — PDF RESUME UPLOAD AND PARSING

## Objective

Allow authenticated users to upload an existing PDF resume and receive structured parsing results from the backend.

### Endpoint

POST `/resume/parse`

### Authentication

Authenticated user.

Use the existing Axios client so the current Supabase access token is attached automatically.

## A. Resume upload interface

Create a professional PDF upload section.

Requirements:

- Drag-and-drop upload.
- Browse files button.
- Selected filename.
- File size display.
- Remove selected file.
- Upload/parse button.
- Upload progress or loading indication where supported.
- Success state.
- Error state.

Accept PDF files only if that is what the backend supports.

Inspect backend validation for:

- Maximum file size.
- File type validation.
- PDF parsing limitations.
- Any other restrictions.

Do not invent a maximum file size.

Enforce frontend checks based on actual backend limits.

Client-side file checks improve UX but do not replace backend validation.

## B. Multipart request

The PDF must be submitted using a multipart form.

The exact multipart field name is:

`file`

Example conceptual implementation:

```js
const formData = new FormData();
formData.append("file", selectedFile);
```

Then call:

```js
api.post("/resume/parse", formData);
```

Important:

- Use the existing Axios instance.
- Do not JSON.stringify the FormData.
- Do not manually create a multipart boundary.
- Allow the browser/Axios adapter to handle the multipart boundary correctly.
- Verify that the authorization header is still attached.
- Do not convert the PDF into a base64 JSON payload unless the backend explicitly requires it.

Test the actual outgoing request.

## C. Parsing result

Inspect the backend route and service before designing the result interface.

Display the actual returned fields.

The frontend specification requires two distinct views:

1. Parsed resume information.
2. Extracted raw resume text.

Do not assume the exact response property names.

Inspect the actual response and map it accurately.

If the response contains structured sections, render those sections clearly.

Possible sections may include:

- Personal information.
- Professional summary.
- Education.
- Work experience.
- Projects.
- Skills.
- Certifications.
- Other sections returned by the backend.

Only render sections that actually exist in the response.

Do not create empty sections with fabricated content.

## D. Review interface

After parsing:

- Show parsed structured information.
- Show extracted resume text separately.
- Allow the user to inspect the extracted content.
- Allow copying the extracted text.
- Allow copying individual useful sections where appropriate.
- Provide a way to parse another resume.

Do not automatically overwrite profile information.

Do not automatically save parsed information to the profile.

Do not claim that the parsed resume is fully accurate.

Display a brief notice:

"AI-extracted resume information may contain errors. Review the extracted content before using it."

## E. Error handling

Handle:

- Invalid file type.
- File too large.
- Empty file.
- Malformed PDF.
- 401 unauthenticated.
- 403 forbidden.
- 413 payload too large, if returned.
- 422 validation error.
- 429 rate limit.
- 500 server error.
- AI service unavailable.
- Network timeout.

Display clear user-friendly messages.

Do not display raw stack traces or internal backend exceptions.

Preserve the selected file when a retry is reasonable.

---

# 6. SUBPHASE 5.2 — RAW RESUME TEXT PARSING

## Objective

Allow users to paste resume text instead of uploading a PDF.

### Endpoint

POST `/resume/parse-text`

### Request model

`ResumeTextParseRequest`

Inspect the actual Pydantic model.

Verify:

- Exact property names.
- Required properties.
- Optional properties.
- Minimum text length.
- Maximum text length.
- Any other validation constraints.

Do not guess the request payload.

## A. Interface

Create a dedicated text-based resume input section.

Requirements:

- Large multiline textarea.
- Clear label.
- Helpful placeholder.
- Character counter.
- Minimum/maximum guidance based on backend schema.
- Clear input action.
- Parse button.
- Loading state.
- Validation messages.

Do not allow submission of blank text.

Do not truncate text silently.

If text exceeds the backend limit, display a validation message.

## B. Parsing request

Submit the exact request model to:

POST `/resume/parse-text`

Do not send additional properties.

Do not alter the original text before sending, except for safe handling required by the exact schema.

## C. Results

Use the same parsed-resume result components used by the PDF workflow wherever the response contracts are identical.

Before sharing components, verify that both endpoints return compatible structures.

If the response structures differ, normalize them in feature-level presentation helpers rather than assuming they are identical.

Display:

- Parsed structured information.
- Extracted or normalized resume text, if returned.
- Any warnings or metadata returned by the backend.

Do not invent fields.

## D. User experience

The user should be able to switch between:

- Upload PDF.
- Paste resume text.

The switch must not accidentally erase existing input without warning.

Do not automatically submit one mode when switching to another.

---

# 7. SUBPHASE 5.3 — ATS RESUME SCORING

## Objective

Allow users to evaluate a resume against a specific job description.

This feature helps users understand how well their resume matches a particular job.

### Endpoint

POST `/resume/ats-score`

### Request model

`ATSScoreRequest`

Inspect the actual Pydantic model and route implementation before implementing.

The frontend specification identifies these conceptual inputs:

- Resume text.
- Job title.
- Job description.
- Required skills.

However, exact property names, types, required fields and constraints must come from the backend.

Do not assume these labels are exact API keys.

## A. ATS scoring page

Create a dedicated page:

Suggested route:

`/app/resume/ats-score`

The page should contain a clean form.

Suggested sections:

### Resume content

Allow the user to:

- Use extracted resume text from Phase 5.1.
- Use text parsed through Phase 5.2.
- Paste resume text manually.

If the user chooses previously extracted content, copy it into the ATS form state.

Do not silently submit it.

Allow the user to edit the content before scoring.

### Job information

Provide fields based on the actual `ATSScoreRequest`.

The conceptual fields include:

- Job title.
- Job description.
- Required skills.

Use appropriate input controls.

Use a textarea for long job descriptions.

Use the correct representation for required skills according to the actual request model.

Do not assume whether required skills should be a list, string or another structure.

## B. Validation

Use React Hook Form and Zod if consistent with existing forms.

Validation must match the backend.

Check:

- Required values.
- Text length.
- Maximum length.
- Required skills representation.
- Empty input.
- Other Pydantic constraints.

Display clear inline errors.

Do not submit unsupported fields.

## C. Submission

Submit the exact request payload to:

POST `/resume/ats-score`

Requirements:

- Use existing API client.
- Prevent duplicate submissions.
- Show loading state.
- Preserve form values on failure.
- Handle backend validation errors.
- Handle unauthorized and unavailable-service responses.

## D. ATS result

This is a critical implementation area.

Before building the result UI:

1. Inspect the actual `/resume/ats-score` route.
2. Inspect the service function.
3. Inspect the actual response structure.
4. Check `/docs` when available.
5. Confirm which fields are returned.
6. Confirm whether the score is a number, percentage, categorical value or another representation.
7. Confirm whether analysis, matched skills, missing skills or recommendations are returned.

Only then implement the result UI.

### Do not invent ATS scoring categories.

Do not assume:

- 80+ means excellent.
- 60+ means average.
- 40+ means poor.
- Any other score thresholds.

Do not invent a score interpretation.

If the backend returns an overall score, show it using the actual returned value and its correct unit.

If the backend returns matched skills, display them.

If the backend returns missing skills, display them.

If the backend returns analysis or recommendations, display those.

If any field is absent, do not create a replacement.

### ATS result layout

Use a clean structure:

1. Overall ATS result.
2. Analysis or explanation, if returned.
3. Matched skills, if returned.
4. Missing skills, if returned.
5. Recommendations, if returned.
6. Additional returned metadata.

Keep the result readable.

Do not create unnecessary charts.

Do not imply that the score guarantees selection, rejection or interview invitations.

### Mandatory notice

Display:

"ATS analysis is an automated estimate based on the supplied resume and job information. It does not guarantee shortlisting or employment."

## E. Re-evaluation

Allow the user to edit the resume or job information and run another analysis.

Do not automatically rerun the API whenever the user edits a field.

Only submit when the user explicitly clicks the scoring button.

---

# 8. SUBPHASE 5.4 — AI RESUME BULLET IMPROVEMENT

## Objective

Allow users to improve individual resume bullet points using the existing AI career coach endpoint.

### Endpoint

POST `/coach/improve-bullet`

### Request model

`BulletImproveRequest`

Inspect the actual Pydantic model and service implementation.

Verify:

- Exact input property names.
- Required fields.
- Optional fields.
- Text limits.
- Other constraints.
- Exact response structure.

Do not invent extra request fields such as target role, tone or industry unless the backend explicitly supports them.

## A. Interface

Create a dedicated resume bullet improvement page or section.

Suggested route:

`/app/resume/bullet-improver`

Provide:

- Original bullet textarea.
- Character count if useful.
- Improve button.
- Loading state.
- Validation errors.

Use a clear placeholder such as:

"Paste one resume bullet you want to improve."

Do not prefill fake examples.

## B. Submission

Send the exact `BulletImproveRequest` payload to:

POST `/coach/improve-bullet`

Prevent duplicate submissions.

Preserve the original text.

Handle:

- Validation errors.
- Unauthorized access.
- Rate limits.
- AI service failures.
- Network errors.

## C. Result presentation

Inspect the exact response structure before implementing.

Show:

### Original version

The user's original text.

### Improved version

The generated text returned by the backend.

Use a side-by-side layout on desktop and a stacked layout on mobile.

If the backend returns additional explanations or suggestions, display them only when available.

Do not invent explanations.

## D. Copy and apply controls

Provide:

- Copy improved bullet.
- Copy original bullet.
- Try again.
- Edit original input.

The copy action should copy only the improved text.

"Apply" must never mean automatically replacing the original text or updating a saved resume.

If an apply control is useful, it must only copy or transfer the generated text into an editable local draft area after explicit user action.

No automatic persistence is allowed.

Show a notice:

"Review AI-generated resume content for accuracy before adding it to your resume."

---

# 9. SUBPHASE 5.5 — AI CAREER COACH CHAT

## Objective

Build a usable conversational interface where authenticated users can ask for career guidance.

### Endpoint

POST `/coach/chat`

### Request model

`CoachChatRequest`

Inspect the exact backend model and service.

Verify:

- Required message field.
- Optional context fields.
- Conversation/session identifiers, if supported.
- Maximum message length.
- Other constraints.
- Exact response structure.

Do not assume a conversation ID exists.

Do not invent a session management endpoint.

## A. Chat interface

Create a professional chat page.

Suggested route:

`/app/coach`

The page should contain:

- Chat header.
- Short description of the career coach.
- Conversation message area.
- User message bubbles.
- Assistant message bubbles.
- Message textarea.
- Send button.
- Loading/typing indicator.
- Error and retry states.

The visual design should match the existing TalentIQ application.

Avoid unnecessary AI-themed decoration.

## B. Initial state

Provide a clean empty state.

Explain briefly what the career coach can help with.

Possible guidance categories:

- Career planning.
- Resume preparation.
- Interview preparation.
- Skill development.
- Job application guidance.

These are examples of possible user questions, not guarantees of backend capabilities.

Do not create fake assistant messages.

Do not display a fabricated previous conversation.

## C. Sending a message

When the user sends a message:

1. Validate it against backend limits.
2. Add the user's message to the current visible conversation.
3. Show a pending/loading state.
4. Send the exact `CoachChatRequest` payload.
5. Receive the backend response.
6. Extract the actual assistant response.
7. Display it in the conversation.

Use the exact request property names.

Do not assume the response property is named `reply`, `message` or `response` without checking the backend.

## D. Message handling

Implement:

- Enter to send, if appropriate.
- Shift + Enter for a new line.
- Disable send for blank input.
- Prevent duplicate submissions.
- Loading state.
- Error state.
- Retry action.
- Preserve message input when a request fails.

Ensure keyboard accessibility.

## E. Conversation persistence

Critical:

The endpoint catalogue provides a conversation-turn endpoint but does not establish a dedicated coach history-list endpoint.

Therefore:

- Do not invent `/coach/history`.
- Do not invent `/coach/sessions`.
- Do not assume the backend persists every message.
- Do not claim conversation history is saved permanently unless the backend confirms it.
- Do not create fake persistent history.

Inspect whether `CoachChatRequest` and its response support conversation context.

If the backend expects conversation context to be sent by the client, implement it using the exact supported request fields.

If the backend returns a conversation/session identifier, preserve and reuse it only as the backend contract specifies.

If no persistence mechanism exists, maintain the conversation in React state for the current page session.

Do not use local storage or browser storage for conversation persistence unless there is an established project requirement and a clear privacy justification.

## F. Long responses

AI responses may be long.

The chat interface should:

- Preserve readable line breaks.
- Render paragraphs and lists correctly.
- Avoid horizontal overflow.
- Keep message bubbles readable.
- Support scrolling.
- Avoid losing earlier visible messages during a new request.

Do not use unsafe HTML rendering for AI responses.

Render text safely.

If Markdown rendering already exists in the project, reuse it safely.

Do not introduce a large dependency solely for simple text formatting without a clear need.

## G. AI response limitations

The career coach provides AI-generated assistance.

Do not describe responses as verified professional advice.

Do not claim the model has access to a user's full profile unless the backend actually provides that context.

Do not create claims about real job vacancies, salaries or employment opportunities unless supported by actual backend data.

Display a brief notice:

"AI-generated guidance may contain inaccuracies. Review important career decisions independently."

---

# 10. OPTIONAL INTEGRATION — RESUME DATA REUSE

Where practical, connect the Phase 5 workflows.

The user should be able to reuse parsed resume text in ATS scoring.

Expected workflow:

1. Upload PDF.
2. Parse resume.
3. Review extracted text.
4. Choose to use that text in ATS scoring.
5. Edit the content.
6. Enter job details.
7. Run ATS analysis.
8. Review the result.

Also allow users to copy improved bullet points into a manually editable resume draft.

Important:

- Do not automatically save parsed content to the profile.
- Do not automatically submit resume text to ATS scoring.
- Do not automatically apply improved bullets.
- Require explicit user action at every transfer point.

Keep this integration simple.

Do not create a new resume editor or permanent resume management system unless existing backend endpoints explicitly support it.

---

# 11. API ARCHITECTURE

Use feature-scoped API services.

Suggested functions:

### Resume API

- `parseResumePdf(file)`
- `parseResumeText(payload)`
- `scoreResume(payload)`

### Coach API

- `improveResumeBullet(payload)`
- `sendCoachMessage(payload)`

Use existing API response utilities.

Do not duplicate:

- Axios setup.
- Authentication header logic.
- Error normalization.
- Response envelope handling.

## Multipart handling

For PDF uploads:

- Use FormData.
- Use exact field `file`.
- Preserve Bearer token.
- Preserve multipart boundary.
- Do not pass through JSON request serialization.

## Request validation

Use Zod schemas aligned with:

- `ResumeTextParseRequest`
- `ATSScoreRequest`
- `BulletImproveRequest`
- `CoachChatRequest`

Use actual Pydantic constraints.

Do not invent request fields.

## Response handling

Inspect each route/service.

Create frontend types through JSDoc or existing project conventions if useful.

Do not build a generic response abstraction that hides important differences between endpoints.

Do not assume all AI responses have the same structure.

---

# 12. SUGGESTED FILE ARCHITECTURE

Inspect the existing project first.

Reuse existing feature folders and naming conventions.

Suggested organization:

`src/features/resume/`

- api/
- hooks/
- schemas/
- components/
- pages/

`src/features/coach/`

- api/
- hooks/
- schemas/
- components/
- pages/

Suggested resume files:

- `resume.api.js`
- `resumeKeys.js`
- `useResume.js`
- `resume.schema.js`
- `ResumeUpload.jsx`
- `ResumeTextInput.jsx`
- `ParsedResumeView.jsx`
- `ExtractedResumeText.jsx`
- `ATSScoreForm.jsx`
- `ATSScoreResult.jsx`
- `ResumeBulletImprover.jsx`
- `ResumeStudioPage.jsx`
- `ATSScorePage.jsx`
- `BulletImproverPage.jsx`

Suggested coach files:

- `coach.api.js`
- `coachKeys.js`
- `useCoach.js`
- `coach.schema.js`
- `CoachChatPage.jsx`
- `CoachMessageList.jsx`
- `CoachMessage.jsx`
- `CoachComposer.jsx`

These names are suggestions.

Do not create redundant components or duplicate functionality.

Keep files small and focused.

---

# 13. ROUTING AND NAVIGATION

Inspect the existing AppShell and navigation.

Do not rebuild the application shell.

Suggested routes:

- `/app/resume`
- `/app/resume/ats-score`
- `/app/resume/bullet-improver`
- `/app/coach`

Follow existing route conventions if they differ.

All Phase 5 pages require authenticated access.

Use existing authentication guards.

Do not create a new authentication system.

Do not expose resume content or coach pages to unauthenticated users.

The backend remains the authorization authority.

Add navigation entries in the appropriate existing student workspace.

Do not add unnecessary navigation items to roles that cannot access these endpoints.

Verify the actual backend access behavior before deciding which roles should see the features.

---

# 14. DESIGN AND USER EXPERIENCE

Maintain the existing TalentIQ design system.

Design direction:

- Modern professional SaaS.
- Clean and minimal.
- Consistent typography.
- Clear visual hierarchy.
- Responsive layouts.
- Accessible controls.
- Minimal animation.
- Appropriate empty states.

Avoid:

- Excessive gradients.
- Glassmorphism.
- Generic AI graphics.
- Fake score gauges.
- Decorative statistics.
- Excessive shadows.
- Unnecessary animated effects.
- Fake sample conversations.

### Resume Studio

Organize the page around clear workflows.

The user should understand:

- Where to upload a resume.
- Where to paste resume text.
- How to review parsed content.
- How to run ATS analysis.
- How to improve individual bullets.

Do not combine every feature into one overwhelming form.

### ATS analysis

Make the score and returned analysis easy to understand.

Do not visually exaggerate the score.

Do not use unsupported color thresholds or performance labels.

### Career coach

The chat interface should feel like a practical career-support tool, not a generic chatbot template.

Use concise UI copy.

Keep the composer easy to access.

Ensure long responses remain readable.

### Mobile responsiveness

Test:

- Resume upload.
- Parsed content.
- ATS form.
- ATS results.
- Bullet comparison.
- Coach chat.

No horizontal overflow.

---

# 15. TANSTACK QUERY AND STATE MANAGEMENT

Follow existing project conventions.

Use feature-scoped query keys where appropriate.

For operations that generate results through POST requests, use mutations unless there is a strong reason to use another approach.

Avoid caching sensitive resume content unnecessarily.

Do not put resume text, PDF content, or coach messages in query keys.

Do not persist sensitive content in local storage.

### Mutation behavior

- Show loading states.
- Prevent duplicate requests.
- Preserve form values on failure.
- Display returned results on success.
- Handle retry deliberately.
- Avoid automatically rerunning expensive AI requests.

For the coach:

- Manage the current conversation state in the appropriate component or hook.
- Preserve earlier messages during subsequent turns.
- Do not clear the conversation on every successful response.
- Do not claim server-side persistence unless supported.

---

# 16. SECURITY AND PRIVACY

Resume documents and extracted text contain personal information.

Follow these rules:

1. Do not log resume text.
2. Do not log uploaded PDF content.
3. Do not put resume content in URLs.
4. Do not store PDF files in local storage.
5. Do not store access tokens manually.
6. Do not expose backend secrets.
7. Do not render AI-generated HTML unsafely.
8. Do not expose one user's parsed resume to another user.
9. Do not create public resume URLs.
10. Do not upload files to an external provider unless the existing backend explicitly performs that operation.

Use authenticated backend requests.

Do not add analytics tracking for resume content or coach messages.

---

# 17. ERROR HANDLING

Use the existing error-normalization utilities.

Provide appropriate messages for:

| Status | Frontend behavior |
|---|---|
| 400 | Show backend validation or request error |
| 401 | Use existing authentication handling |
| 403 | Show access denied |
| 413 | Explain file size restriction if confirmed |
| 422 | Map validation errors to form fields |
| 429 | Explain rate limit and allow retry later |
| 500 | Show a general server error |
| Network error | Explain that the backend could not be reached |
| Timeout | Explain that the operation took too long |

Do not expose raw Python exceptions.

Do not show internal AI provider credentials or backend details.

Preserve user input when a request fails.

---

# 18. TESTING REQUIREMENTS

Test every Phase 5 feature.

## PDF parsing

- PDF file selection works.
- Drag-and-drop works.
- Invalid file type is rejected.
- Actual backend file limits are respected.
- Multipart field is named `file`.
- Authorization token is attached.
- Parsing request succeeds.
- Parsed response renders correctly.
- Extracted text is displayed separately.
- Copy action works.
- Retry behavior works.
- Errors are handled.

## Raw text parsing

- Text input works.
- Character counter works.
- Exact backend minimum/maximum limits are enforced.
- Exact request body is submitted.
- Parsing result renders correctly.
- Empty input is blocked.
- Errors are handled.

## ATS scoring

- Form fields match the exact Pydantic model.
- Required skills use the correct representation.
- Text constraints are correct.
- Request payload is exact.
- Returned score is displayed accurately.
- Analysis is displayed only if returned.
- No fabricated score categories appear.
- Disclaimer is visible.
- Re-evaluation works.
- Errors preserve form state.

## Bullet improvement

- Input validation works.
- Exact request model is used.
- Backend response is rendered accurately.
- Original text remains unchanged.
- Improved text can be copied.
- Retry works.
- No automatic profile or resume modification occurs.

## Career coach

- Authenticated page loads.
- Empty state is correct.
- Blank messages cannot be sent.
- Exact request model is used.
- User messages display correctly.
- Assistant response uses actual backend output.
- Earlier messages remain visible.
- Loading state works.
- Retry behavior works.
- Long responses render correctly.
- No fabricated conversation history appears.
- Message limits match backend constraints.

## Integration

- Parsed resume can be explicitly transferred to ATS form.
- User can edit transferred content.
- Improved bullet can be explicitly copied into an editable draft.
- No content is automatically saved or submitted elsewhere.

## Technical checks

Run:

`npm run build`

Run the lint command defined in `package.json`.

Run available tests.

Fix all issues introduced by Phase 5.

Do not disable lint rules to hide errors.

Do not claim live integration if only mocked or static tests were performed.

---

# 19. IMPLEMENTATION TRACKER — MANDATORY

Update the existing file:

`docs/implementation/IMPLEMENTATION_TRACKER.md`

Do not replace the tracker.

Preserve all previous phase records.

Add Phase 5 with the following checklist:

- [ ] 5.1 PDF resume upload and parsing
- [ ] 5.2 Raw resume text parsing
- [ ] 5.3 ATS resume scoring
- [ ] 5.4 AI resume bullet improvement
- [ ] 5.5 AI career coach chat and integration QA

Mark a subphase complete only after its implementation and relevant contract checks pass.

For each subphase document:

- Features implemented.
- Files created.
- Files modified.
- API endpoints integrated.
- Request schema verified.
- Response structure verified.
- Validation behavior.
- Authentication behavior.
- Error handling.
- Tests performed.
- Test results.
- Known issues.
- Pending live integration work.

### API integration table

Add:

| Feature | Method | Endpoint | Request contract verified | Response verified | Integrated | Tested |
|---|---|---|---|---|---|---|

Include only the five existing Phase 5 endpoints.

### Architecture decisions

Document:

- Multipart PDF upload implementation.
- Raw-text parsing implementation.
- Resume result rendering.
- ATS form validation.
- ATS response rendering.
- Bullet improvement workflow.
- Coach chat request and response handling.
- Conversation state strategy.
- Resume data reuse between features.
- Privacy and sensitive-content handling.

### Important tracker rules

Phase 2, Phase 3 and Phase 4 statuses must remain accurate.

Do not mark old pending live QA as completed unless it has actually been performed.

Do not mark Phase 5 fully completed if any required feature is only partially implemented.

Document backend limitations rather than silently working around them.

---

# 20. PROMPT MANAGEMENT

Save this complete prompt at:

`prompts/PHASE_05_IMPLEMENTATION.md`

Keep all previous phase prompts.

Do not generate Phase 6–11 prompts now.

---

# 21. EXECUTION ORDER

Follow this exact implementation order:

1. Read all project references and implementation tracker.
2. Inspect current resume and coach feature folders.
3. Inspect shared API client, response utilities, error handling and download helpers.
4. Inspect backend `/resume/parse` route and multipart requirements.
5. Implement PDF upload and parsing.
6. Inspect `/resume/parse-text` request and response contracts.
7. Implement raw resume text parsing.
8. Inspect `/resume/ats-score` route, request model and response structure.
9. Implement ATS scoring form and result.
10. Inspect `/coach/improve-bullet` request and response.
11. Implement bullet improvement workflow.
12. Inspect `/coach/chat` request, response and conversation behavior.
13. Implement chat interface.
14. Implement explicit resume-content reuse between parsing and ATS analysis.
15. Integrate routing and navigation.
16. Verify authentication and role access.
17. Run validation, tests, lint and production build.
18. Update the implementation tracker.
19. Save this prompt in the prompts folder.
20. Provide a detailed implementation report.

Work in controlled subphases.

Do not build everything in one giant component.

If a response contract cannot be verified, do not invent it. Document the issue and continue with independently implementable work.

Never modify the backend.

---

# 22. FINAL ACCEPTANCE CRITERIA

Phase 5 is complete only when:

### Resume parsing

- PDF upload works.
- Multipart field is exactly `file`.
- Backend file restrictions are respected.
- Parsed resume information is displayed.
- Extracted resume text is displayed separately.
- Raw-text parsing works.
- Text limits follow backend schemas.
- No fake parsed data is used.

### ATS scoring

- ATS form matches `ATSScoreRequest`.
- Actual backend response is rendered.
- No invented score categories or thresholds appear.
- User can edit resume and job information.
- ATS disclaimer is visible.

### Bullet improvement

- Existing bullet is submitted using `BulletImproveRequest`.
- Original and improved text are shown separately.
- Copy actions work.
- Original content is never overwritten automatically.

### Career coach

- Chat UI works.
- Exact `CoachChatRequest` is used.
- Actual backend response is displayed.
- Message state is handled correctly.
- Retry and error states work.
- No unsupported persistence behavior is claimed.
- AI limitations notice is visible.

### Technical acceptance

- All five existing backend endpoints are integrated.
- Request contracts are verified.
- Response contracts are verified.
- Authentication is preserved.
- No direct Supabase database access is added.
- No backend files are modified.
- No fake AI responses are used.
- No sensitive resume data is stored unnecessarily.
- Existing Phase 0–4 functionality remains intact.
- Build passes.
- Lint passes.
- Implementation tracker is updated accurately.
- Prompt is saved at `prompts/PHASE_05_IMPLEMENTATION.md`.

---

# 23. FINAL IMPLEMENTATION REPORT

After implementation, provide:

1. Phase 5 completion status.
2. PDF upload and parsing details.
3. Raw-text parsing details.
4. ATS scoring implementation.
5. Actual ATS response structure used.
6. Resume bullet improvement implementation.
7. AI coach chat implementation.
8. Conversation persistence behavior discovered.
9. Files created.
10. Files modified.
11. API endpoints integrated.
12. Request schemas verified.
13. Response contracts verified.
14. Authentication and access behavior.
15. Tests performed and results.
16. Build and lint status.
17. Known issues.
18. Pending live integration tests.
19. Confirmation that backend files were not modified.
20. Confirmation that the implementation tracker was updated.
21. Confirmation that the Phase 5 prompt was saved.

Do not claim untested functionality works.

Do not mark Phase 5 fully completed if any required feature is partially implemented.

**Start by inspecting the existing project, the Phase 4 implementation tracker, the frontend specification and the backend technical reference. Then implement Phase 5 in the specified order.**