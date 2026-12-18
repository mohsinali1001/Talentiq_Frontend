import { Activity } from "lucide-react";
import Card from "../../../components/ui/Card";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";

function MetricBar({ label, value }) {
  const numeric = typeof value === "number" ? value : null;
  const clamped = numeric === null ? 0 : Math.max(0, Math.min(100, numeric));

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="font-semibold text-slate-900">
          {numeric === null ? "Unavailable" : `${numeric}%`}
        </span>
      </div>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-label={label}
        aria-valuenow={numeric ?? 0}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-all"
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
        <h2 className="text-base font-semibold text-slate-900">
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
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900">
              Career readiness overview
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Official readiness index and breakdown returned by TalentIQ
            analytics.
          </p>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-left sm:text-right">
          <p className="text-xs font-medium text-blue-700">Readiness Index</p>
          <p className="text-2xl font-semibold text-blue-900">
            {typeof readiness.readiness_index === "number"
              ? `${readiness.readiness_index}%`
              : "Unavailable"}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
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

      <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-200 pt-5 text-center">
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
          <dt className="text-xs text-slate-500">Recorded skills</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-900">
            {typeof counts.skills === "number" ? counts.skills : "—"}
          </dd>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
          <dt className="text-xs text-slate-500">Completed interviews</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-900">
            {typeof counts.completed_interviews === "number"
              ? counts.completed_interviews
              : "—"}
          </dd>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
          <dt className="text-xs text-slate-500">Job applications</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-900">
            {typeof counts.applications === "number" ? counts.applications : "—"}
          </dd>
        </div>
      </dl>
    </Card>
  );
}
