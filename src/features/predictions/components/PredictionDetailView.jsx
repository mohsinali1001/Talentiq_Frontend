import { AlertTriangle, Sparkles, Trash2 } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";

function formatProbability(value) {
  if (typeof value !== "number") return "Unavailable";
  return `${(value * 100).toFixed(2)}%`;
}

export default function PredictionDetailView({
  prediction,
  canDelete = false,
  isDeleting = false,
  onRequestDelete,
}) {
  if (!prediction) return null;

  const probabilities =
    prediction.probabilities && typeof prediction.probabilities === "object"
      ? Object.entries(prediction.probabilities)
      : [];
  const topFactors = Array.isArray(prediction.top_factors)
    ? prediction.top_factors
    : [];
  const warnings = Array.isArray(prediction.warnings)
    ? prediction.warnings
    : [];
  const snapshotEntries =
    prediction.input_snapshot && typeof prediction.input_snapshot === "object"
      ? Object.entries(prediction.input_snapshot)
      : [];

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              {prediction.prediction_type || "Prediction"} record
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">
              {prediction.predicted_label || "—"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Created {formatDateTime(prediction.created_at)}
              {prediction.model_version
                ? ` · Model v${prediction.model_version}`
                : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-right">
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                Positive Probability
              </p>
              <p className="text-lg font-semibold text-slate-900">
                {formatProbability(prediction.positive_probability)}
              </p>
            </div>

            {canDelete && (
              <Button
                type="button"
                variant="danger"
                disabled={isDeleting}
                onClick={onRequestDelete}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Delete
              </Button>
            )}
          </div>
        </div>

        <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Prediction ID
            </dt>
            <dd className="mt-1 break-all font-mono text-xs text-slate-700">
              {prediction.id}
            </dd>
          </div>

          {prediction.model_id && (
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Model ID
              </dt>
              <dd className="mt-1 break-all font-mono text-xs text-slate-700">
                {prediction.model_id}
              </dd>
            </div>
          )}
        </dl>

        {probabilities.length > 0 && (
          <div className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Class probabilities
            </h3>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {probabilities.map(([label, prob]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm"
                >
                  <span className="font-medium text-slate-700">{label}</span>
                  <span className="font-semibold text-slate-900">
                    {formatProbability(prob)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {topFactors.length > 0 && (
          <div className="mt-5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                Top contributing factors
              </h3>
            </div>
            <ul className="mt-2 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
              {topFactors.map((factor, idx) => (
                <li
                  key={`${factor.feature}-${idx}`}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"
                >
                  <span className="font-medium text-slate-800">
                    {factor.feature}
                  </span>
                  <span
                    className={`font-mono text-xs font-semibold ${
                      factor.direction === "positive"
                        ? "text-emerald-700"
                        : factor.direction === "negative"
                          ? "text-red-700"
                          : "text-slate-600"
                    }`}
                  >
                    {factor.direction}
                    {typeof factor.weight === "number" && factor.weight !== 0
                      ? ` (${factor.weight > 0 ? "+" : ""}${factor.weight})`
                      : ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {warnings.length > 0 && (
          <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <div className="flex items-center gap-2 font-semibold">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Warnings recorded</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
              {warnings.map((w, idx) => (
                <li key={`${w.field}-${idx}`}>
                  {w.field} = {w.value} (trained range:{" "}
                  {Array.isArray(w.trained_range)
                    ? `${w.trained_range[0]}–${w.trained_range[1]}`
                    : "n/a"}
                  )
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>

      {snapshotEntries.length > 0 && (
        <Card className="p-6">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-base font-semibold text-slate-900">
              Submitted input snapshot
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Input feature values recorded with this prediction.
            </p>
          </div>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {snapshotEntries.map(([key, value]) => (
              <div
                key={key}
                className="rounded-lg border border-slate-200 bg-slate-50/60 px-3.5 py-2.5"
              >
                <dt className="font-mono text-xs text-slate-500">{key}</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {String(value)}
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      )}
    </div>
  );
}
