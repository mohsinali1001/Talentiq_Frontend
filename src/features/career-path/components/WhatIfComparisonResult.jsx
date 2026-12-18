import { AlertTriangle, ArrowDownRight, ArrowUpRight, Info, Minus } from "lucide-react";
import Card from "../../../components/ui/Card";

function formatProbabilityPct(value) {
  if (typeof value !== "number") return "Unavailable";
  return `${(value * 100).toFixed(2)}%`;
}

function ScenarioSummaryCard({ title, tone, result }) {
  if (!result) return null;

  const warnings = Array.isArray(result.warnings) ? result.warnings : [];
  const topFactors = Array.isArray(result.top_factors)
    ? result.top_factors
    : [];

  return (
    <div
      className={`rounded-xl border p-5 ${
        tone === "simulated"
          ? "border-blue-200 bg-blue-50/40"
          : "border-slate-200 bg-slate-50/60"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {title}
          </p>
          <p className="mt-1 text-xl font-semibold text-slate-900">
            {result.predicted_label || "—"}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-slate-500">Positive probability</p>
          <p className="mt-0.5 text-xl font-semibold text-slate-900">
            {formatProbabilityPct(result.positive_probability)}
          </p>
        </div>
      </div>

      {(result.algorithm || result.model_version) && (
        <p className="mt-2 text-xs text-slate-500">
          {result.algorithm}
          {result.model_version ? ` · v${result.model_version}` : ""}
        </p>
      )}

      {warnings.length > 0 && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <div className="flex items-center gap-1.5 font-semibold">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Out-of-training-range inputs</span>
          </div>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
            {warnings.map((w, idx) => (
              <li key={`${w.field}-${idx}`}>
                {w.field}: {w.value} (trained range:{" "}
                {Array.isArray(w.trained_range)
                  ? `${w.trained_range[0]}–${w.trained_range[1]}`
                  : "n/a"}
                )
              </li>
            ))}
          </ul>
        </div>
      )}

      {topFactors.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-slate-700">Top factors</p>
          <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
            {topFactors.map((factor, idx) => (
              <li
                key={`${factor.feature}-${idx}`}
                className="flex items-center justify-between gap-2"
              >
                <span className="truncate">{factor.feature}</span>
                <span
                  className={`font-mono font-medium ${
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
    </div>
  );
}

export default function WhatIfComparisonResult({ comparison }) {
  if (!comparison) return null;

  const delta =
    typeof comparison.probability_delta_pct === "number"
      ? comparison.probability_delta_pct
      : null;

  const isPositive = delta !== null && delta > 0;
  const isNegative = delta !== null && delta < 0;
  const disclaimer =
    comparison.simulated?.disclaimer || comparison.baseline?.disclaimer;

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Baseline vs. Simulated comparison
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Comparison computed by the backend without modifying your saved
            academic profile.
          </p>
        </div>

        {delta !== null && (
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              isPositive
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : isNegative
                  ? "border-red-200 bg-red-50 text-red-800"
                  : "border-slate-200 bg-slate-100 text-slate-700"
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            ) : isNegative ? (
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Minus className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {delta > 0 ? "+" : ""}
              {delta} percentage points
            </span>
          </div>
        )}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <ScenarioSummaryCard
          title="Baseline"
          tone="baseline"
          result={comparison.baseline}
        />
        <ScenarioSummaryCard
          title="Simulated"
          tone="simulated"
          result={comparison.simulated}
        />
      </div>

      {disclaimer && (
        <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-5 text-slate-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          <p>{disclaimer}</p>
        </div>
      )}
    </Card>
  );
}
