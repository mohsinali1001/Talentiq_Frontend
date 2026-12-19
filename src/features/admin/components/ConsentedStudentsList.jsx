import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";

export default function ConsentedStudentsList({ items = [] }) {
  return (
    <div className="space-y-4">
      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {items.map((row) => {
          const studentName = row.profiles?.full_name || "Consented Student";
          const probPct =
            typeof row.positive_probability === "number"
              ? `${Math.round(row.positive_probability * 100)}%`
              : "—";
          const snap = row.input_snapshot || {};

          return (
            <Card key={row.id} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {studentName}
                  </h3>
                  <p className="font-mono text-[11px] text-slate-500">
                    User: {row.user_id?.slice(0, 8)}…
                  </p>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                    row.predicted_label === "Placed"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-amber-200 bg-amber-50 text-amber-800"
                  }`}
                >
                  {row.predicted_label || "—"} ({probPct})
                </span>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-slate-600">
                {snap.cgpa !== undefined && <span>CGPA: {snap.cgpa}</span>}
                {snap.internships !== undefined && (
                  <span>Internships: {snap.internships}</span>
                )}
                {snap.projects !== undefined && (
                  <span>Projects: {snap.projects}</span>
                )}
              </div>

              {row.created_at && (
                <p className="text-xs text-slate-400">
                  {formatDateTime(row.created_at)}
                </p>
              )}
            </Card>
          );
        })}
      </div>

      {/* Desktop table */}
      <Card className="hidden overflow-hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Student</th>
                <th className="px-5 py-3">Prediction</th>
                <th className="px-5 py-3">Probability</th>
                <th className="px-5 py-3">CGPA</th>
                <th className="px-5 py-3">Internships / Projects</th>
                <th className="px-5 py-3">Model</th>
                <th className="px-5 py-3">Recorded</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {items.map((row) => {
                const studentName =
                  row.profiles?.full_name || "Consented Student";
                const probPct =
                  typeof row.positive_probability === "number"
                    ? `${Math.round(row.positive_probability * 100)}%`
                    : "—";
                const snap = row.input_snapshot || {};

                return (
                  <tr key={row.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900">
                        {studentName}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">
                        {row.user_id?.slice(0, 8)}…
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                          row.predicted_label === "Placed"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                            : "border-amber-200 bg-amber-50 text-amber-800"
                        }`}
                      >
                        {row.predicted_label || "—"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-slate-900">
                      {probPct}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      {snap.cgpa !== undefined ? `${snap.cgpa} / 10` : "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      {snap.internships !== undefined ||
                      snap.projects !== undefined
                        ? `${snap.internships ?? "—"} / ${snap.projects ?? "—"}`
                        : "—"}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-600">
                      {row.model_version || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">
                      {row.created_at ? formatDateTime(row.created_at) : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
