import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpen,
  Bookmark,
  Bot,
  Briefcase,
  Building2,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  Compass,
  FilePlus2,
  FileText,
  FlaskConical,
  GraduationCap,
  History,
  LineChart,
  MessageSquare,
  Mic,
  ShieldCheck,
  SlidersHorizontal,
  User,
  Users,
} from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import Card from "../../../components/ui/Card";
import { formatRoleLabel } from "../../../lib/utils/formatters";
import StudentDashboardView from "../components/StudentDashboardView";

const WORKSPACE_ACTIONS = [
  {
    to: "/app/profile",
    title: "Personal Profile",
    description:
      "Update your display name and manage your history and officer-sharing consent settings.",
    icon: User,
    roles: null,
  },
  {
    to: "/app/student/career-path",
    title: "Career Path",
    description:
      "Browse career roles and run graph search or algorithm comparisons.",
    icon: Compass,
    roles: ["admin"],
  },
  {
    to: "/app/analytics/what-if",
    title: "Placement What-If Analysis",
    description:
      "Compare baseline and simulated student placement profiles safely.",
    icon: SlidersHorizontal,
    roles: ["placement_officer", "admin"],
  },
  {
    to: "/app/placement/predict",
    title: "Placement Predictor",
    description:
      "Generate statistical placement estimates from academic and readiness inputs.",
    icon: LineChart,
    roles: ["placement_officer", "admin"],
  },
  {
    to: "/app/attrition/demo",
    title: "Attrition Model Demo",
    description:
      "Explore the educational HR attrition classification demonstration model.",
    icon: FlaskConical,
    roles: ["hr_demo", "admin"],
  },
  {
    to: "/app/predictions/history",
    title: "Prediction History",
    description:
      "Filter, inspect, delete, and export your saved prediction records.",
    icon: History,
    roles: null,
  },
  {
    to: "/app/resume",
    title: "Resume Studio",
    description:
      "Parse PDF or raw resume text, run ATS scoring, and refine resume bullets.",
    icon: FileText,
    roles: null,
  },
  {
    to: "/app/coach",
    title: "AI Career Coach",
    description:
      "Ask for guidance on skill gaps, resume ATS alignment, and career preparation.",
    icon: Bot,
    roles: null,
  },
  {
    to: "/app/student/assessments",
    title: "Skill Assessments",
    description:
      "Take topic quizzes returned by the assessment catalogue and review scores.",
    icon: BookOpen,
    roles: ["admin"],
  },
  {
    to: "/app/student/badges",
    title: "Verified Badges",
    description:
      "Inspect earned skill badges and recorded assessment attempt history.",
    icon: ShieldCheck,
    roles: ["admin"],
  },
  {
    to: "/app/student/interviews",
    title: "Mock Interviews",
    description:
      "Configure role-based mock interviews, submit answers, and review feedback.",
    icon: Mic,
    roles: ["admin"],
  },
  {
    to: "/app/jobs",
    title: "Browse Jobs",
    description:
      "Search and filter active job openings by type and remote arrangement.",
    icon: Briefcase,
    roles: null,
  },
  {
    to: "/app/jobs/saved",
    title: "Saved Jobs",
    description:
      "Manage saved job postings and revisit opportunities.",
    icon: Bookmark,
    roles: ["admin"],
  },
  {
    to: "/app/jobs/applications",
    title: "My Applications",
    description:
      "Review submitted applications and track their current status.",
    icon: ClipboardList,
    roles: ["admin"],
  },
  {
    to: "/app/companies",
    title: "Company Directory",
    description:
      "Explore registered hiring organizations and their profiles.",
    icon: Building2,
    roles: null,
  },
  {
    to: "/app/talent",
    title: "Talent Directory",
    description:
      "Browse university-verified students, academic summaries, and earned badges.",
    icon: GraduationCap,
    roles: null,
  },
  {
    to: "/app/messages",
    title: "Messages",
    description:
      "Communicate directly within application-linked recruiter and student threads.",
    icon: MessageSquare,
    roles: null,
  },
  {
    to: "/app/notifications",
    title: "Notifications",
    description:
      "Review application updates, status transitions, and verification alerts.",
    icon: Bell,
    roles: null,
  },
  {
    to: "/app/scheduler",
    title: "Interview Scheduler",
    description:
      "Run the CSP solver to build and save conflict-free interview schedules.",
    icon: CalendarDays,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/recruiter/dashboard",
    title: "Recruiter Overview",
    description:
      "View active job counts, applicant status funnel, and average AI match scores.",
    icon: Users,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/recruiter/jobs",
    title: "Recruiter Job Management",
    description:
      "Edit owned job postings, inspect applicants, rank candidates, and export CSVs.",
    icon: Briefcase,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/recruiter/jobs/new",
    title: "Post a Job",
    description:
      "Create a new job listing with optional AI description drafting.",
    icon: FilePlus2,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/recruiter/company",
    title: "My Company Profile",
    description:
      "Create or update your company's directory profile.",
    icon: Building2,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/verification",
    title: "University Verification",
    description:
      "Submit enrollment details and track academic verification status.",
    icon: BadgeCheck,
    roles: ["admin"],
  },
  {
    to: "/app/admin/summary",
    title: "Admin & Officer Summary",
    description:
      "Inspect prediction aggregates, outcome split, student averages, and model registry metadata.",
    icon: BarChart3,
    roles: ["placement_officer", "admin"],
  },
  {
    to: "/app/officer/students",
    title: "Consented Students",
    description:
      "Review placement predictions shared by students who enabled officer consent.",
    icon: GraduationCap,
    roles: ["placement_officer"],
  },
  {
    to: "/app/admin/users",
    title: "User & Role Management",
    description:
      "Browse registered user profiles and assign supported platform roles.",
    icon: Users,
    roles: ["admin"],
  },
  {
    to: "/app/admin/skills",
    title: "Skill Graph & Career Roles",
    description:
      "Create, edit, and delete skill nodes, prerequisite edges, and career roles.",
    icon: Award,
    roles: ["placement_officer", "admin"],
  },
  {
    to: "/app/verification/review",
    title: "Verification Review",
    description:
      "Review pending student verification requests and record approval decisions.",
    icon: ClipboardCheck,
    roles: ["placement_officer", "admin"],
  },
  {
    to: "/app/profile/academic",
    title: "Academic Profile",
    description:
      "Record your CGPA (0–10), marks, internships, projects, and career readiness metrics.",
    icon: GraduationCap,
    roles: ["student"],
  },
  {
    to: "/app/skills",
    title: "Skills Management",
    description:
      "Select skills from the TalentIQ catalogue and set your proficiency levels.",
    icon: Award,
    roles: ["student"],
  },
];

export default function DashboardPage() {
  const { profile, role } = useAuth();

  if (role === "student") {
    return <StudentDashboardView />;
  }

  const availableActions = WORKSPACE_ACTIONS.filter(
    (action) => !action.roles || (role && action.roles.includes(role)),
  );

  return (
    <div className="space-y-7">
      <Card className="p-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/90 bg-teal-50/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-teal-800">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden="true" />
          {formatRoleLabel(role)} Workspace
        </div>

        <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Welcome, {profile?.full_name || "User"}
        </h1>

        <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
          Access your authorized TalentIQ workspace tools and operational modules below.
        </p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {availableActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link key={action.to} to={action.to} className="group block">
              <Card className="flex h-full flex-col justify-between p-5 transition duration-150 group-hover:border-blue-300 group-hover:shadow-sm">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-blue-50/80 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-base font-semibold tracking-tight text-slate-900">
                    {action.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-6 text-slate-500">
                    {action.description}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 group-hover:text-blue-700">
                  <span>Open</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
