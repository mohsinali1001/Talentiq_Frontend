import { Briefcase, CheckCircle2, FileCheck2, TrendingUp } from "lucide-react";
import Card from "../../../components/ui/Card";
import {
  APPLICATION_STATUSES,
  APPLICATION_STATUS_META,
} from "../../jobs/schemas/jobs.schema";

export default function RecruiterOverviewCards({ overview }) {
  if (!overview) return null;

  const totalJobs =
    typeof overview.total_jobs === "number" ? overview.total_jobs : 0;
  const activeJobs =
    typeof overview.active_jobs === "number" ? overview.active_jobs : 0;
  const totalApplications =
    typeof overview.total_applications === "number"
      ? overview.total_applications
      : 0;
  const avgAiScore =
    typeof overview.average_ai_score === "number"
      ? overview.average_ai_score
      : null;

  const funnel =
    overview.status_funnel && typeof overview.status_funnel === "object"
      ? overview.status_funnel
      : {};

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Total Owned Jobs</span>
            <Briefcase className="h-4 w-4 text-blue-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">{totalJobs}</p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Active Jobs</span>
            <CheckCircle2
              className="h-4 w-4 text-emerald-600"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">{activeJobs}</p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Total Applications</span>
            <FileCheck2
              className="h-4 w-4 text-indigo-600"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {totalApplications}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Average AI Match Score</span>
            <TrendingUp className="h-4 w-4 text-amber-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {avgAiScore !== null ? `${avgAiScore}%` : "—"}
          </p>
        </Card>
      </div>

      <Card className="p-5 sm:p-6">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">
            Application Status Funnel
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Backend-aggregated counts across your posted job listings.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {APPLICATION_STATUSES.map((statusKey) => {
            const meta = APPLICATION_STATUS_META[statusKey];
            const count =
              typeof funnel[statusKey] === "number" ? funnel[statusKey] : 0;

            return (
              <div
                key={statusKey}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <span
                  className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${meta.classes}`}
                >
                  {meta.label}
                </span>
                <p className="mt-2 text-xl font-bold text-slate-900">{count}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
