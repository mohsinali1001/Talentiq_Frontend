import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "../features/auth/pages/AuthLayout";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import ForgotPasswordPage from "../features/auth/pages/ForgotPasswordPage";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import StudentDashboardPage from "../features/dashboard/pages/StudentDashboardPage";
import CareerPathPage from "../features/career-path/pages/CareerPathPage";
import WhatIfAnalysisPage from "../features/career-path/pages/WhatIfAnalysisPage";
import PlacementPredictionPage from "../features/placement/pages/PlacementPredictionPage";
import AttritionPredictionPage from "../features/attrition/pages/AttritionPredictionPage";
import PredictionHistoryPage from "../features/predictions/pages/PredictionHistoryPage";
import PredictionDetailPage from "../features/predictions/pages/PredictionDetailPage";
import ResumeStudioPage from "../features/resume/pages/ResumeStudioPage";
import ATSScorePage from "../features/resume/pages/ATSScorePage";
import BulletImproverPage from "../features/coach/pages/BulletImproverPage";
import CoachChatPage from "../features/coach/pages/CoachChatPage";
import AssessmentTopicsPage from "../features/assessments/pages/AssessmentTopicsPage";
import QuizSessionPage from "../features/assessments/pages/QuizSessionPage";
import BadgesPage from "../features/assessments/pages/BadgesPage";
import InterviewPage from "../features/interviews/pages/InterviewPage";
import InterviewSessionPage from "../features/interviews/pages/InterviewSessionPage";
import InterviewHistoryPage from "../features/interviews/pages/InterviewHistoryPage";
import JobBoardPage from "../features/jobs/pages/JobBoardPage";
import JobDetailsPage from "../features/jobs/pages/JobDetailsPage";
import SavedJobsPage from "../features/jobs/pages/SavedJobsPage";
import MyApplicationsPage from "../features/jobs/pages/MyApplicationsPage";
import CompanyDirectoryPage from "../features/companies/pages/CompanyDirectoryPage";
import MyCompanyPage from "../features/companies/pages/MyCompanyPage";
import RecruiterDashboardPage from "../features/recruiter/pages/RecruiterDashboardPage";
import RecruiterJobsPage from "../features/recruiter/pages/RecruiterJobsPage";
import RecruiterJobCreatePage from "../features/recruiter/pages/RecruiterJobCreatePage";
import RecruiterJobEditPage from "../features/recruiter/pages/RecruiterJobEditPage";
import RecruiterJobApplicantsPage from "../features/recruiter/pages/RecruiterJobApplicantsPage";
import RecruiterApplicantDetailPage from "../features/recruiter/pages/RecruiterApplicantDetailPage";
import TalentDirectoryPage from "../features/talent/pages/TalentDirectoryPage";
import SchedulerPage from "../features/scheduling/pages/SchedulerPage";
import MessagingPage from "../features/messaging/pages/MessagingPage";
import NotificationsPage from "../features/notifications/pages/NotificationsPage";
import AdminOverviewPage from "../features/admin/pages/AdminOverviewPage";
import ConsentedStudentsPage from "../features/admin/pages/ConsentedStudentsPage";
import AdminUsersPage from "../features/admin/pages/AdminUsersPage";
import SkillGraphAdminPage from "../features/admin/pages/SkillGraphAdminPage";
import PersonalProfilePage from "../features/profile/pages/PersonalProfilePage";
import AcademicProfilePage from "../features/profile/pages/AcademicProfilePage";
import SkillsPage from "../features/skills/pages/SkillsPage";
import StudentVerificationPage from "../features/verification/pages/StudentVerificationPage";
import VerificationReviewPage from "../features/verification/pages/VerificationReviewPage";
import RequireAuth from "./guards/RequireAuth";
import RequireRole from "./guards/RequireRole";
import GuestOnly from "./guards/GuestOnly";
import AppShell from "./layouts/AppShell";
import PublicLayout from "./layouts/PublicLayout";

function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f8fa] px-6">
      <div className="w-full max-w-xl text-center">
        <img
          src="/brand/talentiq-logo.png"
          alt="TalentIQ"
          className="mx-auto mb-8 h-30 w-auto object-contain"
        />

        <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
          Build your career with intelligence.
        </h1>

        <p className="mx-auto mt-4 max-w-md leading-7 text-slate-500">
          Evaluate your skills, understand your career readiness, and plan
          your next professional step.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/login"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Sign in
          </Link>

          <Link
            to="/register"
            className="rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Create account
          </Link>

          <Link
            to="/assessments/topics"
            className="rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Skill assessments
          </Link>

          <Link
            to="/jobs"
            className="rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Browse jobs
          </Link>
        </div>
      </div>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f7f8fa] px-6 text-center">
      <h1 className="text-5xl font-semibold text-slate-900">404</h1>
      <p className="mt-3 text-slate-500">The page you requested was not found.</p>
      <Link to="/" className="mt-6 font-medium text-blue-600 hover:text-blue-700">
        Return home
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route element={<PublicLayout />}>
          <Route
            path="/assessments/topics"
            element={<AssessmentTopicsPage />}
          />
          <Route path="/jobs" element={<JobBoardPage />} />
          <Route path="/jobs/:jobId" element={<JobDetailsPage />} />
          <Route path="/companies" element={<CompanyDirectoryPage />} />
        </Route>

        <Route element={<GuestOnly />}>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Route>
        </Route>

        <Route element={<RequireAuth />}>
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/app" element={<Navigate to="/dashboard" replace />} />
            <Route path="/app/profile" element={<PersonalProfilePage />} />
            <Route
              path="/app/predictions/history"
              element={<PredictionHistoryPage />}
            />
            <Route
              path="/app/predictions/history/:predictionId"
              element={<PredictionDetailPage />}
            />
            <Route path="/app/resume" element={<ResumeStudioPage />} />
            <Route path="/app/resume/ats-score" element={<ATSScorePage />} />
            <Route
              path="/app/resume/bullet-improver"
              element={<BulletImproverPage />}
            />
            <Route path="/app/coach" element={<CoachChatPage />} />
            <Route path="/app/jobs" element={<JobBoardPage />} />
            <Route path="/app/jobs/:jobId" element={<JobDetailsPage />} />
            <Route path="/app/companies" element={<CompanyDirectoryPage />} />
            <Route path="/app/talent" element={<TalentDirectoryPage />} />
            <Route path="/app/messages" element={<MessagingPage />} />
            <Route path="/app/messages/:convId" element={<MessagingPage />} />
            <Route path="/app/notifications" element={<NotificationsPage />} />

            <Route element={<RequireRole allowedRoles={["student"]} />}>
              <Route
                path="/app/student/dashboard"
                element={<StudentDashboardPage />}
              />
              <Route
                path="/app/profile/academic"
                element={<AcademicProfilePage />}
              />
              <Route path="/app/skills" element={<SkillsPage />} />
            </Route>

            <Route element={<RequireRole allowedRoles={["student", "admin"]} />}>
              <Route
                path="/app/student/career-path"
                element={<CareerPathPage />}
              />
              <Route
                path="/app/student/assessments"
                element={<AssessmentTopicsPage />}
              />
              <Route
                path="/app/student/assessments/:sessionId"
                element={<QuizSessionPage />}
              />
              <Route path="/app/student/badges" element={<BadgesPage />} />
              <Route
                path="/app/student/interviews"
                element={<InterviewPage />}
              />
              <Route
                path="/app/student/interviews/history"
                element={<InterviewHistoryPage />}
              />
              <Route
                path="/app/student/interviews/:sessionId"
                element={<InterviewSessionPage />}
              />
              <Route path="/app/jobs/saved" element={<SavedJobsPage />} />
              <Route
                path="/app/jobs/applications"
                element={<MyApplicationsPage />}
              />
              <Route
                path="/app/verification"
                element={<StudentVerificationPage />}
              />
            </Route>

            <Route
              element={
                <RequireRole
                  allowedRoles={["student", "placement_officer", "admin"]}
                />
              }
            >
              <Route
                path="/app/placement/predict"
                element={<PlacementPredictionPage />}
              />
              <Route
                path="/app/analytics/what-if"
                element={<WhatIfAnalysisPage />}
              />
            </Route>

            <Route element={<RequireRole allowedRoles={["hr_demo", "admin"]} />}>
              <Route
                path="/app/attrition/demo"
                element={<AttritionPredictionPage />}
              />
            </Route>

            <Route
              element={
                <RequireRole
                  allowedRoles={[
                    "recruiter",
                    "placement_officer",
                    "hr_demo",
                    "admin",
                  ]}
                />
              }
            >
              <Route
                path="/app/recruiter/dashboard"
                element={<RecruiterDashboardPage />}
              />
              <Route
                path="/app/recruiter/company"
                element={<MyCompanyPage />}
              />
              <Route
                path="/app/recruiter/jobs"
                element={<RecruiterJobsPage />}
              />
              <Route
                path="/app/recruiter/jobs/new"
                element={<RecruiterJobCreatePage />}
              />
              <Route
                path="/app/recruiter/jobs/:jobId/edit"
                element={<RecruiterJobEditPage />}
              />
              <Route
                path="/app/recruiter/jobs/:jobId/applicants"
                element={<RecruiterJobApplicantsPage />}
              />
              <Route
                path="/app/recruiter/jobs/:jobId/applicants/:applicationId"
                element={<RecruiterApplicantDetailPage />}
              />
              <Route path="/app/scheduler" element={<SchedulerPage />} />
            </Route>

            <Route
              element={
                <RequireRole allowedRoles={["placement_officer", "admin"]} />
              }
            >
              <Route
                path="/app/admin/summary"
                element={<AdminOverviewPage />}
              />
              <Route
                path="/app/admin/skills"
                element={<SkillGraphAdminPage />}
              />
              <Route
                path="/app/verification/review"
                element={<VerificationReviewPage />}
              />
            </Route>

            <Route
              element={<RequireRole allowedRoles={["placement_officer"]} />}
            >
              <Route
                path="/app/officer/students"
                element={<ConsentedStudentsPage />}
              />
            </Route>

            <Route element={<RequireRole allowedRoles={["admin"]} />}>
              <Route path="/app/admin/users" element={<AdminUsersPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
