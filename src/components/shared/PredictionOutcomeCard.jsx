import { AlertTriangle, CheckCircle2, Info, Sparkles } from "lucide-react";
import Card from "../../components/ui/Card";

function formatProbabilityPct(value) {
  if (typeof value !== "number") return "Unavailable";
  return `${(value * 100).toFixed(2)}%`;
}

export default function PredictionOutcomeCard({
  result,
  title = "Prediction Result",
  positiveValue,
  fallbackDisclaimer,
}) {
  if (!result) return null;

  const warnings = Array.isArray(result.warnings) ? result.warnings : [];
  const topFactors = Array.isArray(result.top_factors)
    ? result.top_factors
    : [];
  const probabilities =
    result.probabilities && typeof result.probabilities === "object"
      ? Object.entries(result.probabilities)
      : [];

  const isPositiveMatch =
    positiveValue && result.predicted_label === positiveValue;

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {title}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2.5">
            <span className="text-2xl font-semibold text-slate-900">
              {result.predicted_label || "—"}
            </span>
            {result.model_version && (
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {result.algorithm ? `${result.algorithm} · ` : ""}v
                {result.model_version}
              </span>
            )}
          </div>
        </div>

        {typeof result.positive_probability === "number" && (
          <div
            className={`rounded-xl border px-4 py-2.5 text-left sm:text-right ${
              isPositiveMatch
                ? "border-blue-200 bg-blue-50"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <p className="text-xs font-medium text-slate-600">
              Estimated probability ({positiveValue || "positive class"})
            </p>
            <p className="text-2xl font-semibold text-slate-900">
              {formatProbabilityPct(result.positive_probability)}
            </p>
          </div>
        )}
      </div>

      {probabilities.length > 0 && (
        <div className="mt-5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Class probability distribution
          </h3>
          <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
            {probabilities.map(([label, prob]) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm"
              >
                <span className="font-medium text-slate-700">{label}</span>
                <span className="font-semibold text-slate-900">
                  {formatProbabilityPct(prob)}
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
          <ul className="mt-2.5 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
            {topFactors.map((factor, index) => (
              <li
                key={`${factor.feature}-${index}`}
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
        <div
          role="status"
          className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
        >
          <div className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Out-of-training-range warnings</span>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
            {warnings.map((w, idx) => (
              <li key={`${w.field}-${idx}`}>
                <span className="font-semibold">{w.field}</span> = {w.value} is
                outside the training range (
                {Array.isArray(w.trained_range)
                  ? `${w.trained_range[0]}–${w.trained_range[1]}`
                  : "n/a"}
                ).
              </li>
            ))}
          </ul>
        </div>
      )}

      {typeof result.saved === "boolean" && (
        <div className="mt-5 flex items-center gap-2 text-xs text-slate-600">
          <CheckCircle2
            className={`h-4 w-4 ${
              result.saved ? "text-emerald-600" : "text-slate-400"
            }`}
            aria-hidden="true"
          />
          <span>
            {result.saved
              ? `Saved to prediction history${result.prediction_id ? ` (ID: ${result.prediction_id})` : ""}.`
              : "Not saved to history based on your current consent setting."}
          </span>
        </div>
      )}

      <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-5 text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
        <p>{result.disclaimer || fallbackDisclaimer}</p>
      </div>
    </Card>
  );
}
