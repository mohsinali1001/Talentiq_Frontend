import { Link, Outlet } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  LineChart,
  ShieldCheck,
} from "lucide-react";
import BrandLogo from "../../../components/brand/BrandLogo";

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
    <main className="min-h-screen bg-mist text-ink">
      <div className="grid min-h-screen lg:grid-cols-12">
        <section className="relative flex flex-col justify-between overflow-hidden px-5 py-6 sm:px-10 sm:py-8 lg:col-span-6 lg:px-14 xl:px-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl"
          />

          <div className="relative flex items-center justify-between gap-4">
            <Link to="/" aria-label="TalentIQ home">
              <BrandLogo size="lg" />
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-ink-soft transition hover:bg-slate-900/5 hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to home
            </Link>
          </div>

          <div className="relative mx-auto my-8 w-full max-w-md">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(23,21,74,0.35)] sm:p-8">
              <Outlet />
            </div>
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>© {COPYRIGHT_YEAR} TalentIQ. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <Link to="/jobs" className="transition hover:text-ink">
                Browse Jobs
              </Link>
              <Link to="/assessments/topics" className="transition hover:text-ink">
                Assessments
              </Link>
            </div>
          </div>
        </section>

        <aside className="relative hidden flex-col justify-between overflow-hidden bg-ink p-12 text-white lg:col-span-6 lg:flex xl:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-[26rem] w-[26rem] rounded-full bg-cyan-400/20 blur-3xl"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Career Intelligence Platform
            </span>
          </div>

          <div className="relative max-w-lg">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight xl:text-4xl">
              Understand your readiness. Plan every career move with evidence.
            </h2>
            <p className="mt-4 text-sm leading-6 text-indigo-100/80 sm:text-base sm:leading-7">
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
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-indigo-50 backdrop-blur"
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                      aria-hidden="true"
                    />
                    <span>{point.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative border-t border-white/10 pt-6 text-xs text-indigo-200/70">
            Role-protected access across students, officers, and recruiters
          </div>
        </aside>
      </div>
    </main>
  );
}
