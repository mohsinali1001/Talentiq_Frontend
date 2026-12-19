import {
  CheckCircle2,
  Compass,
  FileText,
  LayoutDashboard,
  LineChart,
  ShieldCheck,
  SlidersHorizontal,
  User,
} from "lucide-react";

const RAIL_ICONS = [LayoutDashboard, Compass, LineChart, FileText, User];

const READINESS_ROWS = [
  { label: "Academic completeness", width: "w-4/5", tone: "bg-indigo-500/80" },
  { label: "Skills coverage", width: "w-3/5", tone: "bg-cyan-500/80" },
  { label: "Mock interview average", width: "w-2/3", tone: "bg-indigo-500/80" },
  { label: "ATS match average", width: "w-1/2", tone: "bg-cyan-500/80" },
];

/**
 * Decorative interface illustration for the hero. It deliberately contains no
 * numbers or percentages: the bars only suggest the layout of the real
 * dashboard, and the caption says so.
 */
export default function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-linear-to-br from-indigo-500/15 via-transparent to-cyan-400/20 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-[0_30px_80px_-30px_rgba(23,21,74,0.4)]">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
          <span className="text-[11px] font-medium text-ink-soft">
            TalentIQ Workspace
          </span>
          <span className="rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-semibold text-cyan-700">
            Role-aware
          </span>
        </div>

        <div className="flex">
          <div
            aria-hidden="true"
            className="hidden w-12 shrink-0 flex-col items-center gap-3 border-r border-slate-100 bg-slate-50/50 py-4 sm:flex"
          >
            {RAIL_ICONS.map((Icon, index) => (
              <span
                key={index}
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                  index === 0
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>

          <div className="min-w-0 flex-1 space-y-3 p-4 sm:p-5">
            <div className="rounded-xl border border-slate-200/80 p-4">
              <p className="text-xs font-semibold text-ink">
                Career Readiness Index
              </p>
              <div className="mt-3 space-y-2.5">
                {READINESS_ROWS.map((row) => (
                  <div key={row.label}>
                    <p className="text-[11px] text-ink-soft">{row.label}</p>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${row.width} ${row.tone}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <Compass
                    className="h-4 w-4 text-indigo-600"
                    aria-hidden="true"
                  />
                  Career path search
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-700">
                    BFS
                  </span>
                  <span className="rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700">
                    Dijkstra
                  </span>
                  <span className="rounded-md border border-cyan-200 bg-cyan-50 px-1.5 py-0.5 text-[10px] font-medium text-cyan-800">
                    A*
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200/80 p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <FileText
                    className="h-4 w-4 text-cyan-700"
                    aria-hidden="true"
                  />
                  Resume &amp; ATS
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-ink-soft">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-cyan-600"
                    aria-hidden="true"
                  />
                  Suggestions you review
                </p>
              </div>
            </div>

            <p className="text-[10px] leading-4 text-slate-400">
              Illustrative layout only. Your dashboard shows values computed
              from your own data.
            </p>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="float-soft absolute -right-2 -top-5 hidden items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3.5 py-2 text-xs font-semibold text-ink shadow-[0_12px_30px_-12px_rgba(23,21,74,0.35)] backdrop-blur sm:flex lg:-right-6"
      >
        <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
        What-If Analysis
      </div>

      <div
        aria-hidden="true"
        className="float-soft absolute -bottom-5 -left-2 hidden items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3.5 py-2 text-xs font-semibold text-ink shadow-[0_12px_30px_-12px_rgba(23,21,74,0.35)] backdrop-blur [animation-delay:-3s] sm:flex lg:-left-6"
      >
        <ShieldCheck className="h-4 w-4 text-cyan-700" />
        Verified Badges
      </div>
    </div>
  );
}
