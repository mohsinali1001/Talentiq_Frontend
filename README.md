# TalentIQ — Frontend

<p align="center">
  <img src="public/brand/talentiq-logo.png" alt="TalentIQ Logo" width="180" />
</p>

<h3 align="center">AI-Powered Career Readiness and Recruitment Platform</h3>

<p align="center">
  A role-based web application connecting students, recruiters, HR professionals, and university placement teams through career intelligence, skill assessment, recruitment management, and machine learning.
</p>

---

## Overview

**TalentIQ** is an AI-powered career readiness and recruitment platform designed to support students in preparing for professional opportunities while helping recruiters and university placement teams manage talent and recruitment workflows.

This repository contains the **frontend application** of TalentIQ. It provides the user interface, navigation, role-based experiences, forms, dashboards, data visualizations, and integration with the TalentIQ FastAPI backend.

The application is built using React, Vite, and Tailwind CSS. Supabase is used for authentication and session management, while application data and business operations are handled through the backend API.

### Key Objectives

- Help students understand and improve their career readiness.
- Provide machine learning-based placement predictions.
- Support skill development through assessments and career-path exploration.
- Assist students with resume improvement and interview preparation.
- Provide recruiters with job and applicant management tools.
- Support university placement teams with student insights and verification workflows.
- Provide HR professionals with an attrition prediction demonstration.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI development |
| Vite 8 | Development server and build tooling |
| JavaScript (ES Modules) | Application programming |
| Tailwind CSS v4 | Styling and responsive layouts |
| React Router v7 | Client-side routing |
| TanStack Query v5 | Server-state management and caching |
| Axios | Backend API communication |
| Supabase JS | Authentication and session management |
| React Hook Form | Form management |
| Zod | Form and data validation |
| Lucide React | Icons |
| Oxlint | Code linting |
| Node.js Test Runner | Automated frontend tests |

---

## System Architecture

The frontend follows a feature-based architecture. Each major application feature has its own API functions, hooks, components, pages, and validation schemas where required.

### High-Level Architecture

```mermaid
flowchart TD
    U[User / Browser] --> FE[TalentIQ React Frontend]

    FE --> ROUTER[React Router]
    FE --> AUTH[Supabase Authentication]
    FE --> STATE[TanStack Query]
    FE --> API[Axios API Client]

    ROUTER --> FEATURES[Feature Modules]
    FEATURES --> STATE
    FEATURES --> API

    AUTH --> SB[Supabase Auth]
    API --> BE[TalentIQ FastAPI Backend]

    BE --> DB[(Supabase PostgreSQL)]
    BE --> ML[Machine Learning Services]
    BE --> AI[AI and Career Intelligence Services]

    SB --> AUTH
```

### Application Responsibilities

**Frontend**
- Renders the user interface.
- Handles navigation and protected routes.
- Manages forms and client-side validation.
- Maintains application state and server-state caching.
- Sends authenticated requests to the backend.
- Displays API responses, errors, and prediction results.

**Supabase Authentication**
- Handles user authentication.
- Maintains user sessions.
- Provides access tokens used for authenticated backend requests.

**FastAPI Backend**
- Handles application business logic.
- Enforces role-based authorization.
- Processes application requests.
- Communicates with the database and AI/ML services.
- Returns application data to the frontend.

**Supabase PostgreSQL**
- Stores application data managed by the backend.
- Supports the platform's user, profile, recruitment, and related application records.

---

## User Roles and Application Features

TalentIQ supports five application roles. Access to protected pages is controlled through frontend route guards, while the backend remains responsible for authoritative authorization.

### 1. Student

Students use TalentIQ to evaluate their career readiness and prepare for professional opportunities.

**Available features:**
- Student dashboard.
- Personal profile management.
- Academic profile management.
- CGPA and academic information.
- Skills catalogue and skill management.
- University verification requests.
- Career-path exploration.
- Career-path graph search and what-if analysis.
- Machine learning-based placement prediction.
- Prediction history and prediction details.
- Resume Studio.
- Resume ATS scoring.
- Resume bullet-point improvement.
- AI Career Coach.
- Skill assessments and quizzes.
- Assessment badges.
- Mock interview practice.
- Interview history.
- Job browsing and job details.
- Saved jobs.
- Job applications and application tracking.
- Messaging.
- Notifications.

### 2. Recruiter

Recruiters use TalentIQ to manage company information, job opportunities, applicants, and recruitment workflows.

**Available features:**
- Recruiter dashboard.
- Company profile management.
- Job creation and editing.
- AI-assisted job description drafting.
- Applicant management.
- Applicant detail views.
- Applicant pipeline and status management.
- TF-IDF-based applicant ranking.
- Candidate comparison.
- Bulk applicant status updates.
- CSV export.
- Interview scheduling.
- Talent directory.
- Messaging.
- Notifications.

### 3. Placement Officer

Placement officers use the platform to monitor student placement-related information and support university recruitment activities.

**Available features:**
- Placement and administrative overview.
- Consented student records.
- Student placement information.
- Student verification review.
- Verification approval and rejection.
- Skill graph management.
- Skill node and relationship management.
- Career role management.
- Placement prediction and what-if analysis.
- Recruiter and applicant workflows where authorized.
- Interview scheduling.
- Talent directory.
- Messaging.

### 4. HR Demo

The HR Demo role provides access to HR-oriented functionality, including the attrition prediction demonstration.

**Available features:**
- Attrition prediction demonstration.
- Recruiter and company workspace.
- Job and applicant workflows where authorized.
- Interview scheduling.
- Talent directory.
- Messaging.
- Notifications.

### 5. Admin

Administrators manage platform-level users and administrative functionality.

**Available features:**
- Administrative overview.
- User listing.
- User role management.
- Verification review.
- Skill graph management.
- Career role management.
- Access to additional cross-role functionality where explicitly authorized by the backend.

> **Authorization note:** Frontend route protection improves navigation and user experience, but it is not a security boundary. The FastAPI backend must independently validate every protected request.

---

## Frontend Feature Modules

The application is organized into feature-based modules under `src/features/`.

| Module | Responsibility |
|---|---|
| `admin` | Administrative dashboards, user management, and skill graph administration |
| `assessments` | Skill assessments, quiz sessions, and badges |
| `attrition` | Attrition prediction interface |
| `auth` | Login, registration, and password recovery |
| `career-path` | Career-path exploration and what-if analysis |
| `coach` | AI Career Coach and resume bullet improvement |
| `companies` | Company directory and company profile management |
| `dashboard` | Main and student dashboard experiences |
| `interviews` | Mock interview practice and interview history |
| `jobs` | Public and authenticated job browsing, saved jobs, and applications |
| `landing` | Public landing page |
| `messaging` | User messaging and conversations |
| `notifications` | Notification interface |
| `placement` | Placement prediction |
| `predictions` | Prediction history and prediction details |
| `profile` | Personal and academic profiles |
| `recruiter` | Recruiter dashboards, jobs, and applicant management |
| `resume` | Resume Studio and ATS scoring |
| `scheduling` | Interview scheduling |
| `skills` | Student skill management |
| `talent` | Talent directory |
| `verification` | Student verification and review workflows |

---

## Project Structure

```text
Talentiq_Frontend/
│
├── public/
│   ├── brand/
│   │   ├── favicon.ico
│   │   ├── favicon.png
│   │   └── talentiq-logo.png
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   │
│   ├── app/
│   │   ├── components/
│   │   ├── guards/
│   │   ├── layouts/
│   │   ├── providers/
│   │   └── App.jsx
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── brand/
│   │   ├── shared/
│   │   └── ui/
│   │
│   ├── features/
│   │   ├── admin/
│   │   ├── assessments/
│   │   ├── attrition/
│   │   ├── auth/
│   │   ├── career-path/
│   │   ├── coach/
│   │   ├── companies/
│   │   ├── dashboard/
│   │   ├── interviews/
│   │   ├── jobs/
│   │   ├── landing/
│   │   ├── messaging/
│   │   ├── notifications/
│   │   ├── placement/
│   │   ├── predictions/
│   │   ├── profile/
│   │   ├── recruiter/
│   │   ├── resume/
│   │   ├── scheduling/
│   │   ├── skills/
│   │   ├── talent/
│   │   └── verification/
│   │
│   ├── lib/
│   │   ├── api/
│   │   ├── supabase/
│   │   └── utils/
│   │
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── docs/
│   └── implementation/
│       └── IMPLEMENTATION_TRACKER.md
│
├── prompts/
│   └── PHASE_*_IMPLEMENTATION.md
│
├── tests/
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
└── vite.config.js
```

### Feature Module Organization

Most feature modules follow a consistent structure:

```text
feature-name/
│
├── api/
│   └── feature.api.js
│
├── components/
│   └── FeatureComponent.jsx
│
├── hooks/
│   └── useFeature.js
│
├── pages/
│   └── FeaturePage.jsx
│
└── schemas/
    └── feature.schema.js
```

Not every feature requires all these directories. The structure is adapted to the actual requirements of each module.

---

## Authentication and Authorization

TalentIQ uses Supabase Auth for user authentication and session management.

### Authentication Flow

1. A user registers or logs in through the frontend.
2. Supabase Auth processes the authentication request.
3. The frontend maintains the authenticated session.
4. The Axios API client retrieves the current Supabase access token.
5. The token is attached to authenticated backend requests using the Bearer authorization header.
6. FastAPI validates the token and determines the user's identity and role.
7. Frontend route guards control access to role-specific pages.

### Route Protection

The application uses three primary route guards:

| Guard | Purpose |
|---|---|
| `RequireAuth` | Restricts routes to authenticated users |
| `GuestOnly` | Restricts guest-only pages such as login and registration |
| `RequireRole` | Restricts routes to specified user roles |

Authentication and application-level providers are located in:

```text
src/app/providers/
src/app/guards/
```

---

## Backend API Integration

The frontend communicates with the TalentIQ FastAPI backend through a centralized Axios client.

**API client location:**

```text
src/lib/api/client.js
```

### API Integration Features

- Centralized API base URL configuration.
- Automatic Supabase access-token retrieval.
- Bearer token attachment.
- Standardized API response normalization.
- Centralized error normalization.
- Request timeout configuration.
- Reusable API functions organized by feature.

Feature-specific API functions are maintained inside their respective modules.

For example:

```text
src/features/
├── admin/api/
├── assessments/api/
├── auth/api/
├── career-path/api/
├── placement/api/
├── recruiter/api/
└── resume/api/
```

This organization keeps backend communication separate from UI components and makes individual features easier to maintain.

### API Response Handling

The frontend uses centralized response and error utilities:

```text
src/lib/api/
├── client.js
├── response.js
├── errors.js
├── download.js
└── health.api.js
```

The API client normalizes successful responses and application errors before they are consumed by feature modules.

---

## Installation and Local Development

### Prerequisites

Install the following tools:

- Node.js 20 or later
- npm
- Git
- A configured Supabase project
- A running TalentIQ FastAPI backend

### 1. Clone the Repository

```bash
git clone https://github.com/mohsinali1001/Talentiq_Frontend
```

Navigate to the project directory:

```bash
cd Talentiq_Frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a local environment file from the example:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux:**

```bash
cp .env.example .env.local
```

### 4. Configure `.env.local`

Add the required project configuration:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

### Environment Variables

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Base URL of the TalentIQ FastAPI backend |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase public anonymous key |

**Security considerations:**

- Never add private credentials to the GitHub repository.
- Never expose the Supabase service-role key in frontend code.
- Frontend environment variables prefixed with `VITE_` are exposed to the browser.
- Use only the public Supabase anon/publishable key intended for frontend use.
- Keep production configuration in the hosting provider's environment-variable settings.

### 5. Start the Development Server

```bash
npm run dev
```

Vite will display the local development URL in the terminal. Open that address in your browser.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs Oxlint |
| `npm test` | Runs the frontend automated test files |

### Run Linting

```bash
npm run lint
```

### Run Automated Tests

```bash
npm test
```

### Create Production Build

```bash
npm run build
```

The generated production files are placed in:

```text
dist/
```

---

## Deployment

The frontend is configured for deployment as a single-page application.

### Vercel Deployment

The repository includes a `vercel.json` configuration for SPA routing.

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This rewrite allows React Router routes to load correctly when users directly open or refresh application URLs.

### Deployment Steps

1. Push the frontend repository to GitHub.
2. Import the repository into Vercel.
3. Select Vite as the frontend framework if automatic detection does not select it.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Configure the required environment variables in Vercel.
7. Deploy the application.
8. Verify that the frontend can communicate with the deployed FastAPI backend.
9. Verify that the configured backend CORS policy allows the deployed frontend origin.

### Production Environment Variables

Configure these variables in the hosting provider:

```env
VITE_API_BASE_URL=YOUR_PRODUCTION_BACKEND_API_URL
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Do not commit production credentials to GitHub.

---

## Testing and Quality Assurance

The frontend repository includes automated tests executed through Node.js's built-in test runner.

The project also uses Oxlint for static code analysis.

Testing areas include:

- Application and route-related behavior.
- Form and schema validation.
- API response and error handling.
- Authentication and authorization-related frontend logic.
- Security-related frontend checks.

Run the available checks using:

```bash
npm test
npm run lint
npm run build
```

A successful production build confirms that Vite can compile the frontend. It does not, by itself, establish that every authenticated workflow works against a live backend and Supabase environment.

---

## Current Integration Boundaries and Known Limitations

The frontend is designed around the capabilities exposed by the current FastAPI backend. Some workflows are therefore subject to backend endpoint limitations.

The following boundaries are documented:

| Area | Current Limitation |
|---|---|
| Assessments | Assessment sessions are stateless on the backend. Refreshing an active quiz restarts it rather than restoring previously submitted answers. |
| AI Career Coach | Messages are persisted server-side, but there is no conversation-history retrieval endpoint. The chat interface is session-scoped. |
| Job Board | `GET /jobs` returns active jobs only. |
| Job Management | A dedicated `DELETE /jobs/{job_id}` endpoint is not available. |
| Applicant Information | `GET /jobs/{job_id}/applications` returns `student_id` without joining candidate name and email. |
| Application Directory | A global applications listing endpoint is not available. |
| Role Management | The backend role-update schema accepts `student`, `placement_officer`, `hr_demo`, and `admin`; it does not accept `recruiter`. |
| Administrative Audit | An audit-log endpoint is not available. |
| Skill Graph | A dedicated skill-edge listing endpoint is not available. |
| Career Roles | `GET /career-path/roles` is restricted to `student` and `admin`; placement officers do not have access through this endpoint. |

These are backend contract boundaries, not necessarily frontend defects. The frontend should not simulate unsupported backend operations or assume that missing information can be retrieved.

### Live Integration Verification

Static checks, production builds, and automated contract-oriented tests do not replace live end-to-end testing.

A complete live verification should test:
- Supabase authentication and session persistence.
- Role-specific login and route access.
- Backend API communication.
- Database-backed operations.
- Prediction workflows.
- Recruitment and applicant workflows.
- Messaging and notifications.
- Direct route navigation and page refresh after deployment.

---

## Development Guidelines

When extending the frontend:

1. Keep feature-specific code inside the relevant `src/features/` module.
2. Keep API communication inside feature API files.
3. Use reusable hooks for server-state operations.
4. Use TanStack Query for server-state management.
5. Use React Hook Form and Zod for form handling and validation where appropriate.
6. Reuse shared UI components instead of duplicating common interface elements.
7. Keep authentication and authorization logic consistent with the backend.
8. Do not hardcode private credentials or API secrets.
9. Do not introduce frontend behavior that assumes unsupported backend endpoints.
10. Run linting, tests, and the production build before submitting changes.

---

## Related Project Repositories

TalentIQ is developed as a multi-part application.

| Component | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| Database and Authentication | Supabase |

**Frontend Repository:** This repository.

**Backend Repository:** Add the actual TalentIQ backend GitHub URL here.

---

## Project Documentation

The repository contains additional implementation references:

```text
docs/
└── implementation/
    └── IMPLEMENTATION_TRACKER.md

Main references/
├── TalentIQ_Frontend_Implementation_Specification.docx
└── TalentIQ_Frontend_Implementation_Specification.md

prompts/
└── PHASE_*_IMPLEMENTATION.md
```

These resources provide additional information about frontend implementation, development phases, and project progress.

---

## Project Team

**TalentIQ — AI-Powered Career Readiness and Recruitment Platform**

Developed by:

- **Mohsin Ali**
- **Muhammad Huzaifa**

---

## License

This project was developed as an academic software engineering and artificial intelligence project.

Unless a separate license is added to this repository, all rights to the project source code and associated materials remain with the project developers.