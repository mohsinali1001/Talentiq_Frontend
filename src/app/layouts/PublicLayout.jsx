import { Link, Outlet } from "react-router-dom";
import BrandLogo from "../../components/brand/BrandLogo";
import SiteNavbar from "../../components/shared/SiteNavbar";

const COPYRIGHT_YEAR = new Date().getFullYear();

const PUBLIC_NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/jobs", label: "Jobs" },
  { to: "/companies", label: "Companies" },
  { to: "/assessments/topics", label: "Assessments" },
];

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-mist text-ink">
      <SiteNavbar items={PUBLIC_NAV_LINKS} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200/90 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" />
            <span className="hidden sm:inline">
              · Career Readiness &amp; Talent Intelligence
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/jobs" className="hover:text-slate-900">
              Jobs
            </Link>
            <Link to="/companies" className="hover:text-slate-900">
              Companies
            </Link>
            <Link to="/assessments/topics" className="hover:text-slate-900">
              Assessments
            </Link>
            <span>© {COPYRIGHT_YEAR} TalentIQ</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
