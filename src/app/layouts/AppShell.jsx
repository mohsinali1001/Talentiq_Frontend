import { useEffect, useMemo, useState } from "react";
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
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  User,
  Users,
  X,
} from "lucide-react";
import CommandPalette from "../../components/shared/CommandPalette";
import { useUnreadMessageCountQuery } from "../../features/messaging/hooks/useMessaging";
import { useNotificationsQuery } from "../../features/notifications/hooks/useNotifications";
import { formatRoleLabel } from "../../lib/utils/formatters";
import { useAuth } from "../providers/AuthProvider";

const NAV_ITEMS = [
  {
    to: "/dashboard",
    label: "Dashboard",
    group: "Overview",
    keywords: "home overview readiness workspace",
    icon: LayoutDashboard,
    roles: null,
  },
  {
    to: "/app/student/career-path",
    label: "Career Path",
    group: "Career & Analytics",
    keywords: "skills graph search bfs dijkstra astar roles",
    icon: Compass,
    roles: ["student", "admin"],
  },
  {
    to: "/app/analytics/what-if",
    label: "What-If Analysis",
    group: "Career & Analytics",
    keywords: "simulation baseline scenario cgpa projects",
    icon: SlidersHorizontal,
    roles: ["student", "placement_officer", "admin"],
  },
  {
    to: "/app/placement/predict",
    label: "Placement Predictor",
    group: "Career & Analytics",
    keywords: "ml prediction probability model estimate",
    icon: LineChart,
    roles: ["student", "placement_officer", "admin"],
  },
  {
    to: "/app/attrition/demo",
    label: "Attrition Demo",
    group: "Career & Analytics",
    keywords: "hr attrition prediction model demo",
    icon: FlaskConical,
    roles: ["hr_demo", "admin"],
  },
  {
    to: "/app/predictions/history",
    label: "Prediction History",
    group: "Career & Analytics",
    keywords: "saved predictions csv export filter logs",
    icon: History,
    roles: null,
  },
  {
    to: "/app/resume",
    label: "Resume Studio",
    group: "Resume & Readiness",
    keywords: "pdf parse text extract cv",
    icon: FileText,
    roles: null,
    end: true,
  },
  {
    to: "/app/resume/ats-score",
    label: "ATS Scorer",
    group: "Resume & Readiness",
    keywords: "ats score job description match keyword",
    icon: BarChart3,
    roles: null,
  },
  {
    to: "/app/resume/bullet-improver",
    label: "Bullet Improver",
    group: "Resume & Readiness",
    keywords: "ai rewrite resume bullet points",
    icon: Sparkles,
    roles: null,
  },
  {
    to: "/app/coach",
    label: "AI Career Coach",
    group: "Resume & Readiness",
    keywords: "chat assistant advisor advice",
    icon: Bot,
    roles: null,
  },
  {
    to: "/app/student/assessments",
    label: "Skill Assessments",
    group: "Resume & Readiness",
    keywords: "quiz test topics score evaluation",
    icon: BookOpen,
    roles: ["student", "admin"],
  },
  {
    to: "/app/student/badges",
    label: "Verified Badges",
    group: "Resume & Readiness",
    keywords: "credentials earned badges certificates",
    icon: ShieldCheck,
    roles: ["student", "admin"],
  },
  {
    to: "/app/student/interviews",
    label: "Mock Interviews",
    group: "Resume & Readiness",
    keywords: "interview practice feedback questions",
    icon: Mic,
    roles: ["student", "admin"],
  },
  {
    to: "/app/jobs",
    label: "Browse Jobs",
    group: "Jobs & Network",
    keywords: "job board openings search apply",
    icon: Briefcase,
    roles: null,
    end: true,
  },
  {
    to: "/app/jobs/saved",
    label: "Saved Jobs",
    group: "Jobs & Network",
    keywords: "bookmarks favorites jobs",
    icon: Bookmark,
    roles: ["student", "admin"],
  },
  {
    to: "/app/jobs/applications",
    label: "My Applications",
    group: "Jobs & Network",
    keywords: "applied status tracker",
    icon: ClipboardList,
    roles: ["student", "admin"],
  },
  {
    to: "/app/companies",
    label: "Companies",
    group: "Jobs & Network",
    keywords: "employers directory organizations",
    icon: Building2,
    roles: null,
  },
  {
    to: "/app/talent",
    label: "Talent Directory",
    group: "Jobs & Network",
    keywords: "students candidates verified profiles",
    icon: GraduationCap,
    roles: null,
  },
  {
    to: "/app/messages",
    label: "Messages",
    group: "Jobs & Network",
    keywords: "chat inbox threads communication",
    icon: MessageSquare,
    roles: null,
  },
  {
    to: "/app/notifications",
    label: "Notifications",
    group: "Jobs & Network",
    keywords: "alerts updates status",
    icon: Bell,
    roles: null,
  },
  {
    to: "/app/recruiter/dashboard",
    label: "Recruiter Overview",
    group: "Recruiting",
    keywords: "pipeline funnel match scores ats",
    icon: Users,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/recruiter/jobs",
    label: "Recruiter Jobs",
    group: "Recruiting",
    keywords: "manage listings applicants ranking",
    icon: Briefcase,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
    end: true,
  },
  {
    to: "/app/recruiter/jobs/new",
    label: "Post a Job",
    group: "Recruiting",
    keywords: "create job posting ai draft",
    icon: FilePlus2,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/recruiter/company",
    label: "My Company",
    group: "Recruiting",
    keywords: "company profile details",
    icon: Building2,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/scheduler",
    label: "Interview Scheduler",
    group: "Recruiting",
    keywords: "csp schedule slots calendar",
    icon: CalendarDays,
    roles: ["recruiter", "placement_officer", "hr_demo", "admin"],
  },
  {
    to: "/app/profile",
    label: "Personal Profile",
    group: "Profile & Verification",
    keywords: "account name consent settings",
    icon: User,
    roles: null,
    end: true,
  },
  {
    to: "/app/profile/academic",
    label: "Academic Profile",
    group: "Profile & Verification",
    keywords: "cgpa marks internships projects",
    icon: GraduationCap,
    roles: ["student"],
  },
  {
    to: "/app/skills",
    label: "Skills",
    group: "Profile & Verification",
    keywords: "skill catalogue proficiency levels",
    icon: Award,
    roles: ["student"],
  },
  {
    to: "/app/verification",
    label: "University Verification",
    group: "Profile & Verification",
    keywords: "student verification approval enrollment",
    icon: BadgeCheck,
    roles: ["student", "admin"],
    end: true,
  },
  {
    to: "/app/admin/summary",
    label: "Admin & Officer Summary",
    group: "Administration",
    keywords: "analytics overview model registry",
    icon: BarChart3,
    roles: ["placement_officer", "admin"],
  },
  {
    to: "/app/officer/students",
    label: "Consented Students",
    group: "Administration",
    keywords: "placement officer shared predictions",
    icon: GraduationCap,
    roles: ["placement_officer"],
  },
  {
    to: "/app/admin/users",
    label: "User Management",
    group: "Administration",
    keywords: "users roles permissions admin",
    icon: Users,
    roles: ["admin"],
  },
  {
    to: "/app/admin/skills",
    label: "Skill Graph & Roles",
    group: "Administration",
    keywords: "nodes edges career roles graph",
    icon: Award,
    roles: ["placement_officer", "admin"],
  },
  {
    to: "/app/verification/review",
    label: "Verification Review",
    group: "Administration",
    keywords: "approve reject verification queue",
    icon: ClipboardCheck,
    roles: ["placement_officer", "admin"],
  },
];

function getInitials(name) {
  const clean = (name || "").trim();
  if (!clean) return "TI";
  const parts = clean.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function groupNavItems(items) {
  const groups = [];
  const byName = new Map();
  for (const item of items) {
    const groupName = item.group || "Workspace";
    if (!byName.has(groupName)) {
      const entry = { name: groupName, items: [] };
      byName.set(groupName, entry);
      groups.push(entry);
    }
    byName.get(groupName).items.push(item);
  }
  return groups;
}

function SidebarNav({
  groups,
  collapsed = false,
  onNavigate,
  onTooltipShow,
  onTooltipHide,
  unreadMessagesCount = 0,
  unreadNotificationsCount = 0,
}) {
  function getBadgeCount(to) {
    if (to === "/app/messages" && unreadMessagesCount > 0) {
      return unreadMessagesCount;
    }
    if (to === "/app/notifications" && unreadNotificationsCount > 0) {
      return unreadNotificationsCount;
    }
    return 0;
  }

  return (
    <nav aria-label="Primary navigation" className="space-y-4 px-2.5 py-3">
      {groups.map((group, groupIndex) => (
        <div key={group.name}>
          {collapsed ? (
            groupIndex > 0 && (
              <div
                aria-hidden="true"
                className="mx-auto mb-2 h-px w-7 bg-slate-200/80"
              />
            )
          ) : (
            <p className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {group.name}
            </p>
          )}

          <div className="space-y-0.5">
            {group.items.map((item) => {
              const Icon = item.icon;
              const badgeCount = getBadgeCount(item.to);

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => {
                    onTooltipHide?.();
                    onNavigate?.();
                  }}
                  onMouseEnter={(event) => {
                    if (collapsed) {
                      onTooltipShow?.(item.label, event.currentTarget);
                    }
                  }}
                  onMouseLeave={() => {
                    if (collapsed) onTooltipHide?.();
                  }}
                  onFocus={(event) => {
                    if (collapsed) {
                      onTooltipShow?.(item.label, event.currentTarget);
                    }
                  }}
                  onBlur={() => {
                    if (collapsed) onTooltipHide?.();
                  }}
                  aria-label={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `group relative flex items-center rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      collapsed
                        ? "mx-auto h-10 w-10 justify-center"
                        : "gap-2.5 px-2.5 py-2"
                    } ${
                      isActive
                        ? "bg-blue-50/95 text-blue-700"
                        : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {!collapsed && isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-full bg-blue-600"
                        />
                      )}
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isActive
                            ? "text-blue-600"
                            : "text-slate-500 group-hover:text-slate-800"
                        }`}
                        aria-hidden="true"
                      />
                      {!collapsed && (
                        <span className="min-w-0 flex-1 truncate">
                          {item.label}
                        </span>
                      )}
                      {!collapsed && badgeCount > 0 && (
                        <span className="inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          {badgeCount > 99 ? "99+" : badgeCount}
                        </span>
                      )}
                      {collapsed && badgeCount > 0 && (
                        <span
                          aria-hidden="true"
                          className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export default function AppShell() {
  const navigate = useNavigate();
  const { profile, role, logout } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [tooltip, setTooltip] = useState(null);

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

  const visibleNavItems = useMemo(
    () =>
      NAV_ITEMS.filter(
        (item) => !item.roles || (role && item.roles.includes(role)),
      ),
    [role],
  );

  const groupedNavItems = useMemo(
    () => groupNavItems(visibleNavItems),
    [visibleNavItems],
  );

  useEffect(() => {
    function handleGlobalShortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }

    window.addEventListener("keydown", handleGlobalShortcut);
    return () => window.removeEventListener("keydown", handleGlobalShortcut);
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) return undefined;

    function handleEscape(event) {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileNavOpen]);

  function showTooltip(label, element) {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    setTooltip({
      label,
      top: rect.top + rect.height / 2,
      left: rect.right + 10,
    });
  }

  function hideTooltip() {
    setTooltip(null);
  }

  function toggleSidebar() {
    setTooltip(null);
    setSidebarCollapsed((prev) => !prev);
  }

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  const displayName = profile?.full_name || "User";
  const initials = getInitials(displayName);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar: sticky to viewport height with independent scrolling */}
        <aside
          aria-label="Workspace sidebar"
          className={`hidden shrink-0 flex-col overflow-hidden border-r border-slate-200/90 bg-white transition-[width] duration-200 ease-out lg:sticky lg:top-0 lg:flex lg:h-screen ${
            sidebarCollapsed ? "lg:w-[72px]" : "lg:w-64"
          }`}
        >
          <div
            className={`flex h-16 shrink-0 items-center border-b border-slate-200/90 ${
              sidebarCollapsed ? "justify-center px-2" : "justify-between px-4"
            }`}
          >
            <Link
              to="/dashboard"
              className="flex min-w-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
            >
              <img
                src="/brand/talentiq-logo.png"
                alt="TalentIQ"
                className="h-8 w-auto shrink-0 object-contain"
              />
              {!sidebarCollapsed && (
                <span className="truncate text-base font-semibold tracking-tight text-slate-900">
                  TalentIQ
                </span>
              )}
            </Link>

            {!sidebarCollapsed && (
              <button
                type="button"
                onClick={toggleSidebar}
                aria-label="Collapse sidebar"
                aria-expanded={true}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            onScroll={hideTooltip}
            className="sidebar-scroll flex-1 overflow-y-auto overflow-x-hidden"
          >
            <SidebarNav
              groups={groupedNavItems}
              collapsed={sidebarCollapsed}
              onTooltipShow={showTooltip}
              onTooltipHide={hideTooltip}
              unreadMessagesCount={unreadMessagesCount}
              unreadNotificationsCount={unreadNotificationsCount}
            />
          </div>

          <div className="shrink-0 border-t border-slate-200/90 p-3">
            {sidebarCollapsed ? (
              <Link
                to="/app/profile"
                onMouseEnter={(event) =>
                  showTooltip(`${displayName} · Profile`, event.currentTarget)
                }
                onMouseLeave={hideTooltip}
                onFocus={(event) =>
                  showTooltip(`${displayName} · Profile`, event.currentTarget)
                }
                onBlur={hideTooltip}
                aria-label={`${displayName} profile`}
                className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                {initials}
              </Link>
            ) : (
              <Link
                to="/app/profile"
                className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition hover:bg-slate-50"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-semibold text-white">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {displayName}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {formatRoleLabel(role)}
                  </p>
                </div>
              </Link>
            )}
          </div>
        </aside>

        {/* Collapsed Sidebar Tooltip (fixed outside overflow-y-auto) */}
        {sidebarCollapsed && tooltip && (
          <div
            role="tooltip"
            style={{ top: tooltip.top, left: tooltip.left }}
            className="pointer-events-none fixed z-50 -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white shadow-lg"
          >
            {tooltip.label}
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
              onClick={() => setMobileNavOpen(false)}
              aria-hidden="true"
            />
            <aside
              aria-label="Mobile navigation drawer"
              className="relative z-50 flex h-full w-72 max-w-[85vw] flex-col bg-white shadow-2xl"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/90 px-4">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileNavOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <img
                    src="/brand/talentiq-logo.png"
                    alt="TalentIQ"
                    className="h-8 w-auto object-contain"
                  />
                  <span className="text-base font-semibold tracking-tight text-slate-900">
                    TalentIQ
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="sidebar-scroll flex-1 overflow-y-auto overflow-x-hidden">
                <SidebarNav
                  groups={groupedNavItems}
                  onNavigate={() => setMobileNavOpen(false)}
                  unreadMessagesCount={unreadMessagesCount}
                  unreadNotificationsCount={unreadNotificationsCount}
                />
              </div>
              <div className="shrink-0 border-t border-slate-200/90 p-3">
                <Link
                  to="/app/profile"
                  onClick={() => setMobileNavOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-slate-50"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-semibold text-white">
                    {initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {displayName}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {formatRoleLabel(role)}
                    </p>
                  </div>
                </Link>
              </div>
            </aside>
          </div>
        )}

        {/* Main Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200/90 bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={toggleSidebar}
                aria-label={
                  sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
                }
                aria-expanded={!sidebarCollapsed}
                className="hidden rounded-lg border border-slate-200/90 bg-white p-2 text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 lg:inline-flex"
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search modules and pages"
                className="flex h-9 w-full max-w-xs items-center justify-between gap-2 rounded-lg border border-slate-200/90 bg-slate-50/80 px-3 text-left text-sm text-slate-500 transition hover:border-slate-300 hover:bg-white hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:w-64 md:w-72"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Search
                    className="h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                  <span className="truncate text-xs sm:text-sm">
                    Search modules...
                  </span>
                </span>
                <kbd className="hidden shrink-0 rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 sm:inline-block">
                  Ctrl K
                </kbd>
              </button>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
              <span className="hidden items-center rounded-full border border-teal-200/90 bg-teal-50/80 px-2.5 py-0.5 text-xs font-medium text-teal-800 md:inline-flex">
                {formatRoleLabel(role)}
              </span>

              <Link
                to="/app/messages"
                aria-label="Messages"
                className="relative rounded-lg border border-slate-200/90 bg-white p-2 text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:bg-slate-50 hover:text-slate-900"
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
                className="relative rounded-lg border border-slate-200/90 bg-white p-2 text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:bg-slate-50 hover:text-slate-900"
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

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:bg-slate-50 hover:text-slate-900 sm:px-3.5 sm:text-sm"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </div>
          </header>

          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
            <Outlet />
          </main>
        </div>
      </div>

      <CommandPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        items={visibleNavItems}
      />
    </div>
  );
}
