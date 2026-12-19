import { CheckCircle2, Clock, XCircle } from "lucide-react";
import {
  APPLICATION_PROGRESS_STAGES,
  APPLICATION_STATUS_META,
} from "../schemas/jobs.schema";

export default function JobApplicationStatus({ status, showProgress = true }) {
  const meta = APPLICATION_STATUS_META[status] || {
    label: status ? String(status) : "Unknown",
    classes: "border-slate-200 bg-slate-100 text-slate-700",
    description: null,
  };

  const isRejected = status === "rejected";
  const currentStageIndex = APPLICATION_PROGRESS_STAGES.indexOf(status);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${meta.classes}`}
        >
          {status === "accepted" ? (
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : isRejected ? (
            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {meta.label}
        </span>
        {meta.description && (
          <span className="text-xs text-slate-600">{meta.description}</span>
        )}
      </div>

      {showProgress && !isRejected && currentStageIndex >= 0 && (
        <div>
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-slate-500">
            Current Application Stage
          </p>
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {APPLICATION_PROGRESS_STAGES.map((stageKey, idx) => {
              const stageMeta = APPLICATION_STATUS_META[stageKey];
              const isReached = idx <= currentStageIndex;
              const isCurrent = idx === currentStageIndex;

              return (
                <li
                  key={stageKey}
                  className={`rounded-lg border px-2.5 py-2 text-xs transition ${
                    isCurrent
                      ? "border-blue-600 bg-blue-50 font-semibold text-blue-900"
                      : isReached
                        ? "border-emerald-200 bg-emerald-50/60 font-medium text-emerald-900"
                        : "border-slate-200 bg-slate-50 text-slate-500"
                  }`}
                >
                  <span className="block truncate">{stageMeta.label}</span>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
