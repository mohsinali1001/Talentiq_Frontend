import { Activity } from "lucide-react";
import Card from "../../../components/ui/Card";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";

function MetricBar({ label, value }) {
  const numeric = typeof value === "number" ? value : null;
  const clamped = numeric === null ? 0 : Math.max(0, Math.min(100, numeric));

  return (
    <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="font-semibold tabular-nums text-slate-900">
          {numeric === null ? "Unavailable" : `${numeric}%`}
        </span>
      </div>
      <div
        className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200/80"
        role="progressbar"
        aria-label={label}
        aria-valuenow={numeric ?? 0}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

export default function ReadinessOverview({
  readiness,
  isLoading,
  isError,
  error,
  onRetry,
}) {
  if (isLoading) {
    return <FormCardSkeleton rows={4} />;
  }

  if (isError) {
    return (
      <ErrorState
        error={error}
        title="Unable to load career readiness"
        onRetry={onRetry}
      />
    );
  }

  if (!readiness) {
    return (
      <Card className="p-6">
        <h2 className="text-base font-semibold tracking-tight text-slate-900">
          Career readiness overview
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Career readiness metrics are currently unavailable from the server.
        </p>
      </Card>
    );
  }

  const components = readiness.components || {};
  const counts = readiness.counts || {};

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-4 border-b border-slate-200/90 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Activity className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="text-base font-semibold tracking-tight text-slate-900">
              Career readiness overview
            </h2>
          </div>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Official readiness index and breakdown returned by TalentIQ
            analytics.
          </p>
        </div>

        <div className="rounded-xl border border-teal-200/90 bg-teal-50/70 px-4 py-2.5 text-left sm:text-right">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-800">
            Readiness Index
          </p>
          <p className="mt-0.5 text-2xl font-semibold tabular-nums tracking-tight text-slate-900">
            {typeof readiness.readiness_index === "number"
              ? `${readiness.readiness_index}%`
              : "Unavailable"}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        <MetricBar
          label="Academic profile completeness"
          value={components.profile_completeness}
        />
        <MetricBar
          label="Skills coverage"
          value={components.skills_coverage}
        />
        <MetricBar
          label="Mock interview average"
          value={components.mock_interview_avg}
        />
        <MetricBar
          label="ATS match average"
          value={components.ats_match_avg}
        />
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-200/90 pt-5 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200/80 bg-white px-4 py-3">
          <dt className="text-xs font-medium text-slate-500">Recorded skills</dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-slate-900">
            {typeof counts.skills === "number" ? counts.skills : "—"}
          </dd>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white px-4 py-3">
          <dt className="text-xs font-medium text-slate-500">
            Completed interviews
          </dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-slate-900">
            {typeof counts.completed_interviews === "number"
              ? counts.completed_interviews
              : "—"}
          </dd>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white px-4 py-3">
          <dt className="text-xs font-medium text-slate-500">Job applications</dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-slate-900">
            {typeof counts.applications === "number" ? counts.applications : "—"}
          </dd>
        </div>
      </dl>
    </Card>
  );
}
