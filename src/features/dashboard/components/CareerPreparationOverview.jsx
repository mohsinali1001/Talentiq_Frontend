import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpen,
  Bookmark,
  Bot,
  Briefcase,
  ClipboardList,
  Compass,
  FileText,
  GraduationCap,
  History,
  LineChart,
  MessageSquare,
  Mic,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  User,
} from "lucide-react";
import Card from "../../../components/ui/Card";

const PREP_LINKS = [
  {
    to: "/app/profile",
    label: "Personal Profile",
    note: "Name & consent settings",
    icon: User,
  },
  {
    to: "/app/profile/academic",
    label: "Academic Profile",
    note: "0–10 CGPA & marks",
    icon: GraduationCap,
  },
  {
    to: "/app/skills",
    label: "Skills",
    note: "Catalogue & proficiency",
    icon: Award,
  },
  {
    to: "/app/verification",
    label: "University Verification",
    note: "Academic verification",
    icon: BadgeCheck,
  },
  {
    to: "/app/student/career-path",
    label: "Career Path",
    note: "Roles & search algorithms",
    icon: Compass,
  },
  {
    to: "/app/analytics/what-if",
    label: "What-If Analysis",
    note: "Placement simulation",
    icon: SlidersHorizontal,
  },
  {
    to: "/app/placement/predict",
    label: "Placement Predictor",
    note: "ML placement estimate",
    icon: LineChart,
  },
  {
    to: "/app/predictions/history",
    label: "Prediction History",
    note: "Saved runs & CSV export",
    icon: History,
  },
  {
    to: "/app/resume",
    label: "Resume Studio",
    note: "PDF & text resume parsing",
    icon: FileText,
  },
  {
    to: "/app/resume/ats-score",
    label: "ATS Scorer",
    note: "Resume-to-job matching",
    icon: BarChart3,
  },
  {
    to: "/app/resume/bullet-improver",
    label: "Bullet Improver",
    note: "AI bullet rewrites",
    icon: Sparkles,
  },
  {
    to: "/app/coach",
    label: "AI Career Coach",
    note: "Session career guidance",
    icon: Bot,
  },
  {
    to: "/app/student/assessments",
    label: "Skill Assessments",
    note: "Topic quizzes & results",
    icon: BookOpen,
  },
  {
    to: "/app/student/badges",
    label: "Verified Badges",
    note: "Passed assessment credentials",
    icon: ShieldCheck,
  },
  {
    to: "/app/student/interviews",
    label: "Mock Interviews",
    note: "Role practice & feedback",
    icon: Mic,
  },
  {
    to: "/app/jobs",
    label: "Browse Jobs",
    note: "Search active openings",
    icon: Briefcase,
  },
  {
    to: "/app/jobs/saved",
    label: "Saved Jobs",
    note: "Bookmarked job listings",
    icon: Bookmark,
  },
  {
    to: "/app/jobs/applications",
    label: "My Applications",
    note: "Submitted status tracking",
    icon: ClipboardList,
  },
  {
    to: "/app/messages",
    label: "Messages",
    note: "Recruiter conversations",
    icon: MessageSquare,
  },
  {
    to: "/app/notifications",
    label: "Notifications",
    note: "Application & status updates",
    icon: Bell,
  },
];

export default function CareerPreparationOverview() {
  return (
    <Card className="p-6">
      <div className="border-b border-slate-200/90 pb-4">
        <h2 className="text-base font-semibold tracking-tight text-slate-900">
          Career preparation modules
        </h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Quick access to all workspace tools available for your student account.
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PREP_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 transition duration-150 hover:border-blue-300 hover:bg-white hover:shadow-xs"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-blue-600 transition group-hover:border-blue-200 group-hover:bg-blue-50">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {item.label}
                  </p>
                  <p className="truncate text-xs text-slate-500">{item.note}</p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-blue-600"
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>
    </Card>
  );
}
