import Card from "../../../components/ui/Card";
import { ALGORITHM_LABELS } from "../schemas/careerPath.schema";

export default function AlgorithmComparison({ comparison }) {
  if (!comparison?.algorithms) return null;

  const entries = Object.entries(comparison.algorithms);

  return (
    <Card className="p-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Algorithm comparison
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Server-computed comparison across supported search algorithms for{" "}
          <span className="font-mono text-slate-700">
            {comparison.role_slug}
          </span>
          .
        </p>
      </div>

      {/* Responsive Table (Desktop/Tablet) */}
      <div className="mt-5 hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="py-2.5 pr-4">Algorithm</th>
              <th className="py-2.5 pr-4">Status</th>
              <th className="py-2.5 pr-4">Steps</th>
              <th className="py-2.5 pr-4">Total Effort</th>
              <th className="py-2.5 pr-4">Nodes Expanded</th>
              <th className="py-2.5">Time (ms)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {entries.map(([key, item]) => {
              const steps = Array.isArray(item.path) ? item.path : [];
              return (
                <tr key={key}>
                  <td className="py-3 pr-4 font-medium text-slate-900">
                    {ALGORITHM_LABELS[key] || key}
                    <span className="ml-1.5 text-xs text-slate-400">
                      ({key})
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-slate-700">{item.status}</td>
                  <td className="py-3 pr-4 text-slate-700">{steps.length}</td>
                  <td className="py-3 pr-4 text-slate-700">
                    {typeof item.total_effort_weeks === "number"
                      ? `${item.total_effort_weeks} weeks`
                      : "—"}
                  </td>
                  <td className="py-3 pr-4 text-slate-700">
                    {item.metrics?.nodes_expanded ?? "—"}
                  </td>
                  <td className="py-3 text-slate-700">
                    {typeof item.metrics?.execution_ms === "number"
                      ? `${item.metrics.execution_ms} ms`
                      : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="mt-5 grid gap-3 md:hidden">
        {entries.map(([key, item]) => {
          const steps = Array.isArray(item.path) ? item.path : [];
          return (
            <div
              key={key}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900">
                  {ALGORITHM_LABELS[key] || key}
                </p>
                <span className="text-xs font-medium text-slate-600">
                  {item.status}
                </span>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <dt className="text-slate-500">Steps</dt>
                  <dd className="font-semibold text-slate-900">{steps.length}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Total effort</dt>
                  <dd className="font-semibold text-slate-900">
                    {typeof item.total_effort_weeks === "number"
                      ? `${item.total_effort_weeks}w`
                      : "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Nodes expanded</dt>
                  <dd className="font-semibold text-slate-900">
                    {item.metrics?.nodes_expanded ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Execution</dt>
                  <dd className="font-semibold text-slate-900">
                    {typeof item.metrics?.execution_ms === "number"
                      ? `${item.metrics.execution_ms} ms`
                      : "—"}
                  </dd>
                </div>
              </dl>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
