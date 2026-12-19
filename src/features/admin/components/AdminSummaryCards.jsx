import { BarChart3, Cpu, GraduationCap, TrendingUp } from "lucide-react";
import Card from "../../../components/ui/Card";

export default function AdminSummaryCards({ summary, models = [] }) {
  if (!summary) return null;

  const totalPredictions =
    typeof summary.total_predictions === "number"
      ? summary.total_predictions
      : 0;
  const countsByType = summary.counts_by_type || {};
  const outcomeSplit = summary.placement_outcome_split || {};
  const averages = summary.placement_averages || {};
  const dailySeries = Array.isArray(summary.predictions_last_30_days)
    ? summary.predictions_last_30_days
    : [];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Total Predictions</span>
            <BarChart3 className="h-4 w-4 text-blue-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {totalPredictions}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Placement: {countsByType.placement ?? 0} • Attrition:{" "}
            {countsByType.attrition ?? 0}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Placement Outcome Split</span>
            <TrendingUp
              className="h-4 w-4 text-emerald-600"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {outcomeSplit.Placed ?? 0}{" "}
            <span className="text-sm font-medium text-slate-500">Placed</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Not Placed: {outcomeSplit.NotPlaced ?? 0}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Student Avg CGPA</span>
            <GraduationCap
              className="h-4 w-4 text-indigo-600"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {averages.cgpa !== null && averages.cgpa !== undefined
              ? `${averages.cgpa} / 10`
              : "—"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Across recorded student profiles
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Avg Experience</span>
            <Cpu className="h-4 w-4 text-amber-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {averages.internships !== null && averages.internships !== undefined
              ? averages.internships
              : "—"}{" "}
            <span className="text-sm font-medium text-slate-500">
              internships
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Avg projects:{" "}
            {averages.projects !== null && averages.projects !== undefined
              ? averages.projects
              : "—"}
          </p>
        </Card>
      </div>

      {/* Predictions last 30 days */}
      <Card className="p-5 sm:p-6">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">
            Predictions Activity (Last 30 Days)
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Daily prediction counts returned by{" "}
            <code className="font-mono">GET /admin/summary</code>.
          </p>
        </div>

        {dailySeries.length === 0 ? (
          <p className="pt-4 text-sm text-slate-500">
            No prediction runs recorded in the past 30 days.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">Date</th>
                  <th className="px-4 py-2.5 text-right">Predictions Run</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {dailySeries.map((point) => (
                  <tr key={point.date}>
                    <td className="px-4 py-2.5 font-mono text-xs text-slate-800">
                      {point.date}
                    </td>
                    <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                      {point.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Active ML Model Registry */}
      {models.length > 0 && (
        <Card className="p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-semibold text-slate-900">
              Active ML Model Registry ({models.length})
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Metadata returned by <code className="font-mono">GET /models</code>.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {models.map((model) => {
              const metrics = model.metrics || {};
              return (
                <div
                  key={model.id || `${model.model_type}-${model.version}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold capitalize text-slate-900">
                      {model.model_type} Model
                    </h3>
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-medium text-blue-700">
                      {model.version}
                    </span>
                  </div>
                  {model.algorithm && (
                    <p className="text-xs font-medium text-slate-700">
                      Algorithm: {model.algorithm}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3 text-xs text-slate-600">
                    {typeof metrics.accuracy === "number" && (
                      <span>Accuracy: {(metrics.accuracy * 100).toFixed(1)}%</span>
                    )}
                    {typeof metrics.precision === "number" && (
                      <span>
                        Precision: {(metrics.precision * 100).toFixed(1)}%
                      </span>
                    )}
                    {typeof metrics.f1 === "number" && (
                      <span>F1: {(metrics.f1 * 100).toFixed(1)}%</span>
                    )}
                  </div>
                  {model.notes && (
                    <p className="text-xs leading-5 text-slate-500">
                      {model.notes}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
