import {
  BadgeCheck,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  Compass,
  FileText,
  FlaskConical,
  GraduationCap,
  History,
  LineChart,
  Mic,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from "lucide-react";

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

export const SECTION_IDS = [
  "home",
  "about",
  "features",
  "how-it-works",
  "roles",
  "get-started",
];

export const CORE_HIGHLIGHTS = [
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

export const FEATURE_CATALOGUE = [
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

export const WORKFLOW_STEPS = [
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

export const USER_GROUPS = [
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
