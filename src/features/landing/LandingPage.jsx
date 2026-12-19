import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  CalendarDays,
  CheckCircle2,
  Compass,
  FileText,
  FlaskConical,
  GraduationCap,
  History,
  LineChart,
  Menu,
  Mic,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "../../app/providers/AuthProvider";

const COPYRIGHT_YEAR = new Date().getFullYear();

const CORE_HIGHLIGHTS = [
  {
    icon: LineChart,
    badge: "ML Analytics",
    title: "AI Placement Prediction",
    description:
      "Schema-driven predictive modeling evaluates academic and readiness inputs to estimate placement outcomes, class probabilities, and top contributing factors.",
  },
  {
    icon: Compass,
    badge: "Graph Search",
    title: "Career Path Exploration",
    description:
      "Explore target career roles and compare BFS, Dijkstra, and A* graph search paths across prerequisite skills to plan your next learning steps.",
  },
  {
    icon: SlidersHorizontal,
    badge: "Simulation",
    title: "What-If Analysis",
    description:
      "Compare your baseline profile against simulated adjustments to CGPA, projects, or internships without altering your saved academic records.",
  },
];

const FEATURE_CATALOGUE = [
  {
    icon: FileText,
    category: "Resume & AI",
    title: "Resume Studio",
    description:
      "Upload PDF resumes or paste raw resume text to extract structured profile, education, and skill details.",
  },
  {
    icon: BarChart3,
    category: "Resume & AI",
    title: "ATS Resume Scoring",
    description:
      "Score your resume against a target job description to surface alignment strengths and missing keywords.",
  },
  {
    icon: Sparkles,
    category: "Resume & AI",
    title: "AI Bullet Improvement",
    description:
      "Generate clearer, impact-oriented resume bullet rewrites for you to review and copy manually.",
  },
  {
    icon: Bot,
    category: "Resume & AI",
    title: "AI Career Coach",
    description:
      "Chat with the career coach for tailored guidance on skill gaps, resume positioning, and interview preparation.",
  },
  {
    icon: BookOpen,
    category: "Credentials",
    title: "Skill Assessments",
    description:
      "Browse public assessment topics and complete structured quizzes with instant scoring and review.",
  },
  {
    icon: ShieldCheck,
    category: "Credentials",
    title: "Verified Badges",
    description:
      "Earn verified skill badges upon passing assessments and track recorded attempt history.",
  },
  {
    icon: Mic,
    category: "Practice",
    title: "Mock Interviews",
    description:
      "Configure role-based mock interviews, answer questions one by one, and review structured evaluation feedback.",
  },
  {
    icon: Briefcase,
    category: "Opportunities",
    title: "Job Browsing & Tracking",
    description:
      "Search and filter active job openings, save listings, submit applications, and follow status updates.",
  },
  {
    icon: History,
    category: "Records",
    title: "Prediction History",
    description:
      "Filter historical placement and attrition predictions, inspect run details, delete entries, or export CSVs.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Build & verify your profile",
    description:
      "Complete your personal profile, record 0–10 academic metrics, select skills with proficiency levels, and submit university verification.",
  },
  {
    step: "02",
    title: "Evaluate readiness & paths",
    description:
      "Review your backend-computed Career Readiness Index, explore skill-graph routes, and simulate improvements with What-If Analysis.",
  },
  {
    step: "03",
    title: "Strengthen resume & credentials",
    description:
      "Parse your resume, inspect ATS alignment, refine bullets, earn Verified Badges, and practice with Mock Interviews.",
  },
  {
    step: "04",
    title: "Connect with opportunities",
    description:
      "Generate placement estimates, browse open jobs, apply to matching roles, and communicate directly within application threads.",
  },
];

const USER_GROUPS = [
  {
    id: "student",
    label: "Students",
    icon: GraduationCap,
    summary:
      "Track readiness, close skill gaps, prepare resumes, verify credentials, and apply to active openings.",
    capabilities: [
      "Career Readiness Index & profile setup checklist",
      "Skill graph pathfinding (BFS, Dijkstra, A*) & What-If simulation",
      "Resume Studio, ATS Scorer, Bullet Improver & AI Career Coach",
      "Skill assessments, Verified Badges, Mock Interviews & Job applications",
    ],
  },
  {
    id: "recruiter",
    label: "Recruiters",
    icon: Briefcase,
    summary:
      "Publish openings, evaluate ranked applicants, compare candidates, and coordinate interview schedules.",
    capabilities: [
      "Company profile setup & job creation with optional AI drafting",
      "Applicant pipeline tracking & candidate comparison panels",
      "CSP-powered conflict-free Interview Scheduler",
      "Direct application-linked messaging & candidate CSV exports",
    ],
  },
  {
    id: "placement_officer",
    label: "Placement Officers",
    icon: BadgeCheck,
    summary:
      "Oversee university verification queues, consented student analytics, and institutional placement operations.",
    capabilities: [
      "Approve or reject student university verification requests",
      "Review predictions shared by students with officer consent",
      "Manage skill nodes, prerequisite edges & career role definitions",
      "Access placement prediction tools & aggregate summary analytics",
    ],
  },
  {
    id: "hr_demo",
    label: "HR Demo Users",
    icon: FlaskConical,
    summary:
      "Explore the educational HR attrition classification demonstration alongside recruiting and scheduling tools.",
    capabilities: [
      "Schema-driven HR attrition classification demonstration model",
      "Top contributing factor breakdowns & probability inspection",
      "Recruiter overview, job management & interview scheduler access",
      "Prediction history logging & CSV export",
    ],
  },
  {
    id: "admin",
    label: "Administrators",
    icon: Users,
    summary:
      "Govern user roles, platform-wide analytics, skill graphs, verification workflows, and model metadata.",
    capabilities: [
      "User directory & role assignment controls",
      "Aggregate prediction volume, outcome split & model registry metadata",
      "Skill graph node, edge & career role administration",
      "Full oversight across verification review & recruiter operations",
    ],
  },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState("student");

  const activeGroup =
    USER_GROUPS.find((group) => group.id === selectedRoleId) || USER_GROUPS[0];
  const ActiveGroupIcon = activeGroup.icon;

  return (
    <div id="home" className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/brand/talentiq-logo.png"
              alt="TalentIQ"
              className="h-8 w-auto object-contain"
            />
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              TalentIQ
            </span>
          </Link>

          <nav
            aria-label="Landing page navigation"
            className="hidden items-center gap-1 md:flex"
          >
            <a
              href="#home"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100/80 hover:text-slate-900"
            >
              Home
            </a>
            <a
              href="#features"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100/80 hover:text-slate-900"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100/80 hover:text-slate-900"
            >
              How It Works
            </a>
            <a
              href="#about"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100/80 hover:text-slate-900"
            >
              About
            </a>
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-blue-700"
              >
                Open Dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-blue-700"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 md:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <nav aria-label="Mobile navigation" className="space-y-1">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Home
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                How It Works
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                About
              </a>
            </nav>

            <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-700"
                >
                  Open Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
          <div className="animate-ui-fade-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/80 px-3 py-1 text-xs font-semibold text-teal-800">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden="true" />
              AI-Powered Career & Placement Intelligence
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              Measure career readiness. Navigate every step with clarity.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              TalentIQ unifies academic verification, skill-graph career paths,
              ML placement analytics, AI resume preparation, and campus hiring
              in one structured platform.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={isAuthenticated ? "/dashboard" : "/register"}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
              >
                {isAuthenticated ? "Open Dashboard" : "Get Started"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-6 text-xs font-medium text-slate-500">
              <Link
                to="/assessments/topics"
                className="inline-flex items-center gap-1.5 hover:text-blue-600"
              >
                <BookOpen className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                Public Skill Assessments
              </Link>
              <Link
                to="/jobs"
                className="inline-flex items-center gap-1.5 hover:text-blue-600"
              >
                <Briefcase className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                Browse Job Board
              </Link>
              <Link
                to="/companies"
                className="inline-flex items-center gap-1.5 hover:text-blue-600"
              >
                <Building2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                Company Directory
              </Link>
            </div>
          </div>

          {/* Product Interface Preview Composition */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-900 p-2 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                </div>
                <span className="text-[11px] font-medium text-slate-400">
                  TalentIQ Workspace Preview
                </span>
                <span className="rounded bg-teal-500/15 px-2 py-0.5 text-[10px] font-semibold text-teal-300">
                  Role-Aware
                </span>
              </div>

              <div className="mt-2 grid gap-2.5 rounded-xl bg-[#f8fafc] p-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:col-span-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <Activity className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-slate-900">
                        Career Readiness Analytics
                      </span>
                    </div>
                    <span className="rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-800">
                      Live Backend Index
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                    <div className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-2">
                      Academic Completeness
                    </div>
                    <div className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-2">
                      Skills Coverage
                    </div>
                    <div className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-2">
                      Mock Interview Avg
                    </div>
                    <div className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-2">
                      ATS Match Avg
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                    <Compass className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    Career Path Search
                  </div>
                  <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
                    Compare BFS, Dijkstra, and A* routes across verified skill
                    prerequisites.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-700">
                      BFS
                    </span>
                    <span className="rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      Dijkstra
                    </span>
                    <span className="rounded border border-teal-200 bg-teal-50 px-1.5 py-0.5 text-[10px] font-medium text-teal-800">
                      A*
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                    <FileText className="h-4 w-4 text-teal-600" aria-hidden="true" />
                    Resume & ATS Studio
                  </div>
                  <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
                    Parse PDF resumes, score job descriptions, and refine impact
                    bullets.
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-[10px] font-medium text-slate-600">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                    User-reviewed suggestions
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            Platform Overview
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Structured career intelligence from profile setup to placement
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Instead of scattered spreadsheets and disconnected prep tools,
            TalentIQ keeps academic verification, readiness diagnostics, skill
            credentials, and hiring workflows grounded in one system of record.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CORE_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:border-blue-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Features */}
      <section
        id="features"
        className="border-y border-slate-200/80 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Core Capabilities
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Every module built for measurable preparation
              </h2>
            </div>
            <Link
              to="/assessments/topics"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Try a public skill assessment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_CATALOGUE.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex flex-col bg-white p-6 transition hover:bg-slate-50/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-blue-600">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-medium text-teal-700">
                      {feature.category}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            How It Works
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            From academic record to verified readiness in four steps
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-semibold text-white">
                {item.step}
              </span>
              <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Supported User Groups */}
      <section className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Role-Based Workspaces
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Tailored views for every participant
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Select a role to inspect the modules available in its workspace.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="flex flex-wrap gap-2 lg:col-span-4 lg:flex-col">
              {USER_GROUPS.map((group) => {
                const Icon = group.icon;
                const active = group.id === activeGroup.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setSelectedRoleId(group.id)}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                      active
                        ? "border-blue-600 bg-blue-50/70 text-blue-900 shadow-2xs"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-blue-600" : "text-slate-400"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{group.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-[#f8fafc] p-6 sm:p-8 lg:col-span-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <ActiveGroupIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                    {activeGroup.label}
                  </h3>
                  <p className="text-sm text-slate-600">{activeGroup.summary}</p>
                </div>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {activeGroup.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3.5 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-slate-900 px-6 py-12 text-white shadow-lg sm:px-12 sm:py-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                Ready to start
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Bring clarity to your career readiness and hiring pipeline.
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Create an account to access your personalized workspace, or
                explore public job postings and skill assessments right away.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={isAuthenticated ? "/dashboard" : "/register"}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                {isAuthenticated ? "Open Dashboard" : "Get Started"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800"
              >
                Browse Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/90 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-sm">
              <div className="flex items-center gap-2.5">
                <img
                  src="/brand/talentiq-logo.png"
                  alt="TalentIQ"
                  className="h-7 w-auto object-contain"
                />
                <span className="text-base font-semibold tracking-tight text-slate-900">
                  TalentIQ
                </span>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                AI-powered career readiness, skill verification, placement
                analytics, and campus recruitment platform.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Platform
                </p>
                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  <li>
                    <a href="#features" className="hover:text-slate-900">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#how-it-works" className="hover:text-slate-900">
                      How It Works
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="hover:text-slate-900">
                      Overview
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Explore
                </p>
                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  <li>
                    <Link to="/jobs" className="hover:text-slate-900">
                      Browse Jobs
                    </Link>
                  </li>
                  <li>
                    <Link to="/companies" className="hover:text-slate-900">
                      Companies
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/assessments/topics"
                      className="hover:text-slate-900"
                    >
                      Skill Assessments
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Account
                </p>
                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  <li>
                    <Link to="/login" className="hover:text-slate-900">
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" className="hover:text-slate-900">
                      Get Started
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/forgot-password"
                      className="hover:text-slate-900"
                    >
                      Forgot Password
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {COPYRIGHT_YEAR} TalentIQ. All rights reserved.
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <Award className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
              <CalendarDays className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              Built for verified student readiness and hiring clarity.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
