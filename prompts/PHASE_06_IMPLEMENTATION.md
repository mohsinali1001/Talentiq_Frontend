# TalentIQ — Phase 6 Implementation
## Skill Assessments, Verified Badges, and Mock Interviews

You are working on the TalentIQ frontend project.

Your task is to implement Phase 6 of the TalentIQ Frontend Implementation Specification.

Phase 5 (Resume Studio and AI Career Coach) has been implemented and is working. Do not rebuild or unnecessarily modify completed features.

This phase must integrate with the existing FastAPI backend. The backend is already implemented and must remain completely unchanged.

---

# 1. First: Read Project Documentation

Before making any changes, carefully read these files:

1. `Main references/TalentIQ_Frontend_Implementation_Specification.md`
2. `Main references/TalentIQ_Backend_Technical_Reference_for_Claude.md`
3. The current implementation tracker:
   - `docs/IMPLEMENTATION_TRACKER.md`
   - If the tracker is stored elsewhere, locate and read the existing one.
4. Existing frontend architecture and implementation files.
5. Existing API client, authentication provider, route guards, shared components, and navigation.

Also inspect the existing Phase 2, Phase 3, Phase 4, and Phase 5 implementations to understand the established coding conventions.

Do not assume that the tracker is located at the paths above. Locate the actual files first.

**Important:** Phase 5 is complete and working. Preserve its functionality.

# 2. Non-Negotiable Rules

These rules must be followed throughout Phase 6.

1. Do not modify the FastAPI backend.
2. Do not modify backend routes, services, repositories, schemas, database tables, SQL functions, or authentication logic.
3. Do not create new backend endpoints.
4. Do not directly access Supabase database tables from the frontend.
5. Use the existing Axios API client.
6. Use the existing Supabase authentication session and Bearer token integration.
7. Use React, JavaScript, Tailwind CSS v4, React Router v7, TanStack Query v5, React Hook Form, Zod, and Lucide React.
8. Follow the existing feature-based architecture.
9. Reuse existing UI components, providers, utilities, and hooks wherever appropriate.
10. Do not install unnecessary dependencies.
11. Do not replace existing project architecture.
12. Do not modify completed Phase 2–5 features unless a genuine integration issue requires it.
13. Never fabricate API response fields, question content, answer options, scores, feedback, badges, or interview results.
14. Backend authorization is authoritative. Frontend guards only control navigation and user experience.

# 3. Phase 6 Objectives

Implement two complete modules:

### Module A — Skill Assessments

- Public assessment topic catalogue.
- Start quiz.
- Question-by-question assessment experience.
- Submit quiz.
- Display assessment results.
- Display verified badges.

### Module B — Mock Interviews

- Start a mock interview.
- Configure the interview using supported backend inputs.
- Display questions returned by the backend.
- Submit answers one at a time.
- Display returned feedback and evaluation.
- Handle session completion.
- Display interview history.
- Display individual interview details and feedback.

Both modules must be fully integrated with the existing backend.

# 4. Backend API Contract Verification — Mandatory

Before implementing either module, inspect the actual backend contracts.

Use the available backend reference document and the actual FastAPI `/docs` endpoint:

`http://127.0.0.1:8000/docs`

If the backend source is available in the workspace, inspect the corresponding route, schema, and service implementations.

Verify:

- Exact HTTP methods.
- Exact endpoint paths.
- Request body fields.
- Required and optional fields.
- Field types and constraints.
- Enum values.
- Response structures.
- Error responses.
- Authentication requirements.
- Role restrictions.
- Session lifecycle.
- Quiz completion behavior.
- Interview completion behavior.

Do not infer request or response structures from endpoint names.

If documentation and actual runtime OpenAPI disagree, use the running backend contract and investigate the discrepancy without modifying the backend.

Create a short contract verification record in the implementation tracker before proceeding.

# 5. Module A — Skill Assessments

## 5.1 Assessment Topic Catalogue

Endpoint:

`GET /assessments/topics`

Access: Public.

Create a page that displays all assessment topics returned by the backend.

Suggested route:

`/assessments/topics`

Requirements:

- Fetch topics using TanStack Query.
- Display topic name, description, and other metadata only when returned.
- Display available assessment information only when supported by the response.
- Provide a clear Start Assessment action for each available topic.
- Use backend-returned identifiers when starting an assessment.
- Include loading, empty, and error states.
- This page must remain accessible without authentication if the backend permits it.

Do not hardcode topics or generate fake assessment data.

## 5.2 Start Quiz

Endpoint:

`POST /assessments/start`

Access: `student`, `admin`.

Request model:

`StartQuizRequest`

Before implementation, inspect its exact Pydantic definition and confirm the payload fields and constraints.

Requirements:

- Start an assessment using the selected topic and exact supported request fields.
- Use the backend-returned quiz/session identifier.
- Read questions and answer options from the response.
- Navigate to the active quiz experience after successful creation.
- Handle API errors and invalid topic/session responses.
- Prevent accidental duplicate start requests while the first request is processing.

Do not create questions or answer options in the frontend.

## 5.3 Quiz Interface

Build a question-by-question assessment interface.

Suggested route:

`/app/student/assessments/:sessionId`

Requirements:

- Display the current question returned by the backend.
- Display answer options exactly as returned.
- Support the answer selection format required by the backend.
- Allow navigation between questions only if the backend workflow supports it.
- Show question progress only when the required question count is available.
- Preserve the user's current selections while navigating, where appropriate.
- Clearly distinguish selected and unselected answers.
- Provide a final review/submit action if supported by the backend workflow.
- Prevent duplicate submissions.
- Show submission loading states.
- Handle expired or invalid sessions.
- Handle page refresh and lost local state gracefully.

Do not invent a countdown timer, question limit, passing score, negative marking, or scoring algorithm.

Do not assume that the backend supports resuming an unfinished quiz. Verify this first.

## 5.4 Submit Quiz

Endpoint:

`POST /assessments/submit`

Access: `student`, `admin`.

Request model:

`SubmitQuizRequest`

Inspect the exact Pydantic schema and construct the request using only supported fields.

Requirements:

- Submit answers in the exact expected structure.
- Use backend-issued session/quiz identifiers where required.
- Validate the request using Zod.
- Handle 400, 401, 403, 404, 409, and 422 responses appropriately.
- Prevent multiple submissions.
- Display the returned result only after a successful response.
- Invalidate relevant assessment queries after submission.

Do not calculate scores in React.

## 5.5 Quiz Results

Create a result screen using the actual submit response.

Display only fields returned by the backend, such as:

- Score.
- Correct answers.
- Incorrect answers.
- Total questions.
- Percentage.
- Explanations.
- Feedback.
- Completion status.

These are examples of possible result fields, not guaranteed response properties.

Inspect the actual service response before implementing the result component.

If a field is not returned, do not manufacture it.

Provide:

- A clear completion state.
- A review option if the backend returns the necessary information.
- A link back to the assessment catalogue.
- A link to verified badges.

## 5.6 Verified Badges

Endpoint:

`GET /assessments/my-badges`

Access: `student`, `admin`.

Suggested route:

`/app/student/badges`

Requirements:

- Fetch the authenticated user's badges.
- Display badge name, description, verification status, and other returned metadata.
- Use backend-returned badge identifiers.
- Display an appropriate empty state when no badges exist.
- Clearly distinguish verified and unverified states if both are returned.
- Do not invent badge levels, achievements, or verification rules.
- Do not assume that every completed quiz automatically produces a badge.

Use a clean badge-card layout consistent with TalentIQ's design system.

# 6. Module B — Mock Interviews

## 6.1 Start Mock Interview

Endpoint:

`POST /interviews/start`

Access: `student`, `admin`.

Request model:

`StartInterviewRequest`

First inspect the actual Pydantic model and backend service.

Determine:

- Required request fields.
- Optional request fields.
- Target role requirements.
- Number of questions, if configurable.
- Any supported interview type or difficulty values.
- Whether the backend selects questions automatically.
- Exact response structure.
- Initial session status.

Build the setup form using only supported fields and enum values.

Suggested route:

`/app/student/interviews`

Requirements:

- Provide a clean mock interview introduction.
- Allow the user to configure supported interview parameters.
- Validate inputs with React Hook Form and Zod.
- Start the interview through the API.
- Navigate to the active session using the backend-returned session ID.
- Prevent duplicate start requests.
- Display appropriate loading and error states.

Do not invent interview categories, difficulty values, or configuration options.

## 6.2 Interview Session Interface

Endpoint used for answer submission:

`POST /interviews/{session_id}/answer`

Access: `student`, `admin`.

Build a focused interview experience.

Requirements:

- Display the current question returned by the backend.
- Display the question number or progress only when the backend provides enough information.
- Provide a text input for answers if that matches the request contract.
- Validate the answer according to `SubmitAnswerRequest`.
- Provide a submit-answer action.
- Display returned feedback when available.
- Move to the next question only according to the actual backend response.
- Preserve the current session ID.
- Handle completed sessions.
- Handle invalid or expired sessions.
- Prevent duplicate answer submissions.
- Provide clear loading and submission states.

Inspect `SubmitAnswerRequest` before writing the answer form.

Do not invent the next question or assume the backend always returns one immediately.

## 6.3 Interview Answer Submission

Endpoint:

`POST /interviews/{session_id}/answer`

Request model:

`SubmitAnswerRequest`

Requirements:

- Use the backend-returned session ID in the URL.
- Submit the exact expected JSON payload.
- Use the existing API client.
- Normalize and display backend errors.
- Update the interview session state using the actual response.
- Do not fabricate feedback or evaluation results.
- Do not submit an answer more than once accidentally.

Inspect the backend service to understand whether each submission:

- Returns another question.
- Returns feedback for the submitted answer.
- Returns a score.
- Returns a completion status.
- Returns a final interview result.

Implement the UI according to the actual behavior.

## 6.4 Interview History

Endpoint:

`GET /interviews/history/me`

Access: `student`, `admin`.

Suggested route:

`/app/student/interviews/history`

Requirements:

- Fetch the current user's interview history.
- Display session records returned by the backend.
- Display available metadata such as target role, status, score, date, or other returned fields.
- Provide a View Details action.
- Include loading, empty, and error states.
- Use backend-returned session IDs.
- Invalidate or refresh history after an interview is completed.

Do not assume unsupported pagination or filters.

## 6.5 Interview Detail and Feedback

Endpoint:

`GET /interviews/{session_id}`

Access: `student`, `admin`.

Suggested route:

`/app/student/interviews/:sessionId`

Requirements:

- Fetch the selected interview session.
- Display the session details returned by the backend.
- Display submitted questions and answers if included.
- Display feedback, scores, strengths, weaknesses, or recommendations only when returned.
- Clearly identify completed and incomplete sessions based on actual status values.
- Handle unauthorized access and missing sessions.
- Do not calculate or invent interview performance scores.

The detail page must also work when opened directly from a browser URL.

# 7. Required Frontend Architecture

Follow the existing feature architecture.

Suggested structure:

`src/features/assessments/`

- `api/assessments.api.js`
- `hooks/assessmentKeys.js`
- `hooks/useAssessments.js`
- `schemas/assessment.schema.js`
- `components/AssessmentTopicCard.jsx`
- `components/AssessmentTopicList.jsx`
- `components/QuizQuestion.jsx`
- `components/QuizProgress.jsx`
- `components/QuizResult.jsx`
- `components/VerifiedBadgeCard.jsx`
- `pages/AssessmentTopicsPage.jsx`
- `pages/QuizSessionPage.jsx`
- `pages/QuizResultPage.jsx`
- `pages/BadgesPage.jsx`

`src/features/interviews/`

- `api/interviews.api.js`
- `hooks/interviewKeys.js`
- `hooks/useInterviews.js`
- `schemas/interview.schema.js`
- `components/InterviewSetupForm.jsx`
- `components/InterviewQuestion.jsx`
- `components/InterviewAnswerForm.jsx`
- `components/InterviewFeedback.jsx`
- `components/InterviewHistoryList.jsx`
- `components/InterviewDetailView.jsx`
- `pages/InterviewPage.jsx`
- `pages/InterviewSessionPage.jsx`
- `pages/InterviewHistoryPage.jsx`
- `pages/InterviewDetailPage.jsx`

This is a suggested structure, not permission to create unnecessary files.

If equivalent components or conventions already exist, reuse them.

# 8. API Layer Requirements

Keep API calls separate from UI components.

Assessment API functions should cover:

- `getAssessmentTopics`
- `startQuiz`
- `submitQuiz`
- `getMyBadges`

Interview API functions should cover:

- `startInterview`
- `submitInterviewAnswer`
- `getMyInterviewHistory`
- `getInterviewDetail`

Use the existing Axios client from:

`src/lib/api/client.js`

Follow the existing response envelope and error normalization conventions.

Do not create another Axios instance.

Do not call Supabase database tables directly.

# 9. TanStack Query Requirements

Create feature-specific query key factories.

Assessment query keys should cover:

- Topics.
- User badges.
- Any supported quiz/session data that can actually be fetched.

Interview query keys should cover:

- Interview history.
- Individual interview detail.

Use mutations for:

- Starting quizzes.
- Submitting quizzes.
- Starting interviews.
- Submitting interview answers.

After successful operations:

- Invalidate relevant query keys.
- Refresh interview history after completion.
- Refresh badge data after quiz completion if the backend workflow can award badges.
- Avoid unnecessary refetching during an active interview.

Do not create queries for nonexistent endpoints.

# 10. Routing and Navigation

Integrate the pages into the existing React Router configuration.

Suggested routes:

Public:
- `/assessments/topics`

Authenticated student:
- `/app/student/assessments`
- `/app/student/assessments/:sessionId`
- `/app/student/badges`
- `/app/student/interviews`
- `/app/student/interviews/:sessionId`
- `/app/student/interviews/history`

Use existing `RequireAuth` and `RequireRole` components.

Assessment and interview operations must be restricted to:

- `student`
- `admin`

The topic catalogue remains public.

Do not grant access to recruiter, placement_officer, or hr_demo simply because they are authenticated.

Backend authorization remains authoritative.

Update the sidebar navigation in the existing AppShell without disrupting current navigation.

# 11. UI/UX Requirements

Maintain the existing TalentIQ visual language.

The design should be:

- Modern.
- Professional.
- Minimal.
- Responsive.
- Consistent with Phase 2–5.
- Easy for university students to understand.

Avoid:

- Excessive gradients.
- Glassmorphism.
- Generic AI-generated dashboard styling.
- Unnecessary animations.
- Overly complex assessment layouts.
- Decorative elements that reduce usability.

Use existing:

- Button.
- Card.
- FormField.
- Skeleton.
- EmptyState.
- ErrorState.
- PageHeader.
- StatusBadge.
- ConfirmDialog.
- Toast notifications.

If any existing component already provides the required functionality, reuse it.

All interactive controls must work.

Provide loading, success, empty, error, and forbidden states.

Ensure mobile usability.

# 12. Privacy and Session Handling

- Do not store sensitive answer content or interview responses in localStorage.
- Do not place answers in URL parameters.
- Do not log interview answers or assessment responses to the browser console.
- Keep temporary session data in appropriate React state.
- Use backend persistence as the source of truth.
- Do not claim that an unfinished session can be recovered unless the backend supports it.
- Do not fabricate completed sessions.

Handle browser refresh and navigation carefully. If the backend has no endpoint to resume or fetch an active quiz, clearly handle that limitation rather than pretending the session can be restored.

# 13. Testing Requirements

Perform the following tests.

## Assessment Tests

- Topics load successfully without authentication.
- Topics empty state works.
- Quiz start request matches `StartQuizRequest`.
- Questions and options render from backend data.
- Answer selections work correctly.
- Submit request matches `SubmitQuizRequest`.
- Duplicate submissions are prevented.
- Result page displays actual response data.
- Badge list loads successfully.
- Empty badge state works.
- Unauthorized access is handled.

## Interview Tests

- Interview setup matches `StartInterviewRequest`.
- Interview starts successfully.
- Session questions render correctly.
- Answer submission matches `SubmitAnswerRequest`.
- Next-question behavior follows the backend response.
- Completion state works.
- Interview history loads.
- Interview detail loads by session ID.
- Feedback and scores are rendered only when returned.
- Unauthorized and missing-session errors are handled.

## General Tests

Run:

`npx oxlint .`

Run:

`npm run build`

Also perform:

- Zod schema boundary tests.
- API request payload assertions.
- Response rendering tests where test infrastructure exists.
- Route guard checks.
- Loading/error/empty state checks.
- Mobile layout review.

Do not claim live API testing was completed unless the backend was actually running and the relevant authenticated workflows were executed.

If Supabase connectivity or test accounts prevent live testing, document that limitation honestly.

# 14. Implementation Tracker

Update the existing tracker:

`docs/IMPLEMENTATION_TRACKER.md`

Do not create a duplicate tracker.

Add a Phase 6 section containing:

- Phase status.
- Subphase status.
- Files created.
- Files modified.
- API endpoints integrated.
- Request contracts verified.
- Response contracts verified.
- Tests performed.
- Acceptance criteria.
- Known issues.
- Remaining live E2E tests.

Use these subphases:

- 6.1 Assessment topic catalogue.
- 6.2 Quiz start and question flow.
- 6.3 Quiz submission and results.
- 6.4 Verified badges.
- 6.5 Mock interview start and setup.
- 6.6 Interview question and answer workflow.
- 6.7 Interview history and detail.
- 6.8 Integration testing and acceptance.

Do not mark a subphase complete simply because its components were created.

Mark it complete only after its API integration, contract verification, and applicable tests pass.

Keep live authenticated E2E status separate from static verification.

# 15. Prompt Documentation

The project contains a prompts folder for phase implementation prompts.

Do not overwrite existing prompts.

This prompt should already be saved as:

`prompts/PHASE_06_IMPLEMENTATION.md`

Update the tracker with the prompt path if appropriate.

# 16. Final Report

When implementation is finished, provide a concise but complete report containing:

1. Phase 6 completion status.
2. Features implemented.
3. API endpoints integrated.
4. Files created.
5. Files modified.
6. Tests performed and their actual results.
7. Build and lint status.
8. Any known issues.
9. Any live E2E tests still pending.
10. Confirmation that no backend files were modified.

Do not begin Phase 7 automatically.

Stop after Phase 6 and wait for approval.

---

# Final Instruction

Implement Phase 6 carefully, in the existing TalentIQ architecture.

Prioritize exact backend integration over visual assumptions.

Do not invent functionality that the backend does not support.

Do not modify the backend.

Preserve all working Phase 1–5 functionality.

The final result must be a functional, tested, backend-integrated assessment and mock-interview experience—not merely a collection of frontend screens.