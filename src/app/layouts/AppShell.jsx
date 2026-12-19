import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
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
  LayoutDashboard,
  LineChart,
  LogOut,
  Menu,
  MessageSquare,
  Mic,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  User,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "../providers/AuthProvider";
import { useUnreadMessageCountQuery } from "../../features/messaging/hooks/useMessaging";
import { useNotificationsQuery } from "../../features/notifications/hooks/useNotifications";
import { formatRoleLabel } from "../../lib/utils/formatters";

const NAV_ITEMS = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    roles: null,
  },
  {
    to: "/app/student/career-path",
    label: "Career Path",
    icon: Compass,
    roles: ["student", "admin"],
  },
  {
    to: "/app/analytics/what-if",
    label: "What-If Analysis",
    icon: SlidersHorizontal,
    roles: ["student", "placement_officer", "admin"],
  },
  {
    to: "/app/placement/predict",
    label: "Placement Predictor",
    icon: LineChart,
    roles: ["student", "placement_officer", "admin"],
  },
  {
    to: "/app/attrition/demo",
    label: "Attrition Demo",
    icon: FlaskConical,
    roles: ["hr_demo", "admin"],
  },
  {
    to: "/app/predictions/history",
    label: "Prediction History",
    icon: History,
    roles: null,
  },
  {
    to: "/app/resume",
    label: "Resume Studio",
    icon: FileText,
    roles: null,
    end: true,
  },
  {
    to: "/app/resume/ats-score",
    label: "ATS Scorer",
    icon: BarChart3,
    roles: null,
  },
  {
    to: "/app/resume/bullet-improver",
    label: "Bullet Improver",
    icon: Sparkles,
    roles: null,
  },
  {
    to: "/app/coach",
    label: "AI Career Coach",
    icon: Bot,
    roles: null,
  },
  {
    to: "/app/student/assessments",
    label: "Skill Assessments",
    icon: BookOpen,
    roles: ["student", "admin"],
  },
  {
    to: "/app/student/badges",
    label: "Verified Badges",
    icon: ShieldCheck,
    roles: ["student", "admin"],
  },
  {
    to: "/app/student/interviews",
    label: "Mock Interviews",
    icon: Mic,
    roles: ["student", "admin"],
  },
  {
    to: "/app/jobs",
    label: "Browse Jobs",
    icon: Briefcase,
    roles: null,
    end: true,
  },
  {
    to: "/app/jobs/saved",
    label: "Saved Jobs",
    icon: Bookmark,
    roles: ["student", "admin"],
  },
  {
    to: "/app/jobs/applications",
    label: "My Applications",
    icon: ClipboardList,
    roles: ["student", "admin"],
  },
  {
    to: "/app/companies",
    label: "Companies",
    icon: Building2,
    roles: null,
  },
  {
    to: "/app/talent",
    label: "Talent Directory",
    icon: GraduationCap,
    roles: null,
  },
  {
    to: "/app/messages",
    label: "Messages",
    icon: MessageSquare,
    roles: null,
  },
  {
    to: "/app/notifications",
    label: "Notifications",
    icon: Bell,
    roles: null,
  },
  {
    to: "/app/recruiter/dashboard",
    label: "Recruiter Overview",
    icon: Users,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/recruiter/jobs",
    label: "Recruiter Jobs",
    icon: Briefcase,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
    end: true,
  },
  {
    to: "/app/recruiter/jobs/new",
    label: "Post a Job",
    icon: FilePlus2,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/recruiter/company",
    label: "My Company",
    icon: Building2,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/scheduler",
    label: "Interview Scheduler",
    icon: CalendarDays,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/profile",
    label: "Personal Profile",
    icon: User,
    roles: null,
    end: true,
  },
  {
    to: "/app/profile/academic",
    label: "Academic Profile",
    icon: GraduationCap,
    roles: ["student"],
  },
  {
    to: "/app/skills",
    label: "Skills",
    icon: Award,
    roles: ["student"],
  },
  {
    to: "/app/verification",
    label: "University Verification",
    icon: BadgeCheck,
    roles: ["student", "admin"],
    end: true,
  },
  {
    to: "/app/admin/summary",
    label: "Admin & Officer Summary",
    icon: BarChart3,
    roles: ["placement_officer", "admin"],
  },
  {
    to: "/app/officer/students",
    label: "Consented Students",
    icon: GraduationCap,
    roles: ["placement_officer"],
  },
  {
    to: "/app/admin/users",
    label: "User Management",
    icon: Users,
    roles: ["admin"],
  },
  {
    to: "/app/admin/skills",
    label: "Skill Graph & Roles",
    icon: Award,
    roles: ["placement_officer", "admin"],
  },
  {
    to: "/app/verification/review",
    label: "Verification Review",
    icon: ClipboardCheck,
    roles: ["placement_officer", "admin"],
  },
];

function SidebarNav({ items, onNavigate }) {
  return (
    <nav aria-label="Primary navigation" className="space-y-1 px-3 py-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

export default function AppShell() {
  const navigate = useNavigate();
  const { profile, role, logout } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const unreadMessagesQuery = useUnreadMessageCountQuery({
    staleTime: 30_000,
  });
  const notificationsQuery = useNotificationsQuery({
    staleTime: 30_000,
  });
  const unreadMessagesCount =
    typeof unreadMessagesQuery.data === "number" ? unreadMessagesQuery.data : 0;
  const unreadNotificationsCount =
    typeof notificationsQuery.data?.unread_count === "number"
      ? notificationsQuery.data.unread_count
      : 0;

  const visibleNavItems = NAV_ITEMS.filter(
    (item) => !item.roles || (role && item.roles.includes(role)),
  );

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
          <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-5">
            <img
              src="/brand/talentiq-logo.png"
              alt="TalentIQ"
              className="h-9 w-auto object-contain"
            />
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              TalentIQ
            </span>
          </div>

          <div className="flex-1 overflow-y-auto">
            <SidebarNav items={visibleNavItems} />
          </div>

          <div className="border-t border-slate-200 p-4">
            <p className="truncate text-sm font-medium text-slate-900">
              {profile?.full_name || "User"}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              {formatRoleLabel(role)}
            </p>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-900/40"
              onClick={() => setMobileNavOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative z-50 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
              <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/brand/talentiq-logo.png"
                    alt="TalentIQ"
                    className="h-8 w-auto object-contain"
                  />
                  <span className="text-lg font-semibold text-slate-900">
                    TalentIQ
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <SidebarNav
                  items={visibleNavItems}
                  onNavigate={() => setMobileNavOpen(false)}
                />
              </div>
            </aside>
          </div>
        )}

        {/* Main Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                {formatRoleLabel(role)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/app/messages"
                aria-label="Messages"
                className="relative rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                {unreadMessagesCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 inline-flex min-w-[1.1rem] items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                    {unreadMessagesCount > 99 ? "99+" : unreadMessagesCount}
                  </span>
                )}
              </Link>

              <Link
                to="/app/notifications"
                aria-label="Notifications"
                className="relative rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 inline-flex min-w-[1.1rem] items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                    {unreadNotificationsCount > 99
                      ? "99+"
                      : unreadNotificationsCount}
                  </span>
                )}
              </Link>

              <span className="hidden text-sm font-medium text-slate-700 sm:inline">
                {profile?.full_name || "User"}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </div>
          </header>

          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
