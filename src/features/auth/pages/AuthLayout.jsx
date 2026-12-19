import { Link, Outlet } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Compass, LineChart, ShieldCheck } from "lucide-react";

const COPYRIGHT_YEAR = new Date().getFullYear();

const AUTH_POINTS = [
  {
    icon: LineChart,
    text: "Schema-driven placement readiness & probability breakdowns",
  },
  {
    icon: Compass,
    text: "Skill-graph career paths with BFS, Dijkstra, and A* comparison",
  },
  {
    icon: ShieldCheck,
    text: "Verified badges, ATS resume scoring, and mock interview practice",
  },
];

export default function AuthLayout() {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-12">
        <section className="flex flex-col justify-between px-5 py-6 sm:px-10 sm:py-8 lg:col-span-6 lg:px-14 xl:px-20">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src="/brand/talentiq-logo.png"
                alt="TalentIQ"
                className="h-9 w-auto object-contain"
              />
              <span className="text-lg font-semibold tracking-tight text-slate-900">
                TalentIQ
              </span>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-200/60 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to home
            </Link>
          </div>

          <div className="mx-auto my-8 w-full max-w-md">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)] sm:p-8">
              <Outlet />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>© {COPYRIGHT_YEAR} TalentIQ. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <Link to="/jobs" className="hover:text-slate-900">
                Browse Jobs
              </Link>
              <Link to="/assessments/topics" className="hover:text-slate-900">
                Assessments
              </Link>
            </div>
          </div>
        </section>

        <aside className="relative hidden flex-col justify-between overflow-hidden bg-slate-900 p-12 text-white lg:col-span-6 lg:flex xl:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-slate-800"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-[26rem] w-[26rem] rounded-full border border-slate-800"
          />

          <div className="relative flex items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Career Intelligence Platform
            </span>
          </div>

          <div className="relative max-w-lg">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight xl:text-4xl">
              Understand your readiness. Plan every career move with evidence.
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-300 sm:text-base">
              Sign in to access your role-based TalentIQ workspace across
              academic verification, ML readiness analytics, resume tools, and
              hiring pipelines.
            </p>

            <ul className="mt-8 space-y-3.5">
              {AUTH_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <li
                    key={point.text}
                    className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-800/40 px-4 py-3 text-sm text-slate-200"
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-300"
                      aria-hidden="true"
                    />
                    <span>{point.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative flex items-center justify-between border-t border-slate-800 pt-6 text-xs text-slate-400">
            <span>Role-protected access across students, officers, and recruiters</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
