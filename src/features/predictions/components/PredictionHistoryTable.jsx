import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Eye, Trash2 } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";

function formatProbability(value) {
  if (typeof value !== "number") return "—";
  return `${(value * 100).toFixed(2)}%`;
}

export default function PredictionHistoryTable({
  items,
  meta,
  isDeleting,
  onRequestDelete,
  onPageChange,
}) {
  const page = meta?.page ?? 1;
  const pageSize = meta?.page_size ?? 10;
  const total = typeof meta?.total === "number" ? meta.total : items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const canPrev = page > 1;
  const canNext = page * pageSize < total;

  return (
    <Card className="overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Predicted Label</th>
              <th className="px-5 py-3">Probability</th>
              <th className="px-5 py-3">Model Version</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/70">
                <td className="px-5 py-3.5 font-medium capitalize text-slate-900">
                  {item.prediction_type || "—"}
                </td>
                <td className="px-5 py-3.5 font-semibold text-slate-900">
                  {item.predicted_label || "—"}
                </td>
                <td className="px-5 py-3.5 text-slate-700">
                  {formatProbability(item.positive_probability)}
                </td>
                <td className="px-5 py-3.5 text-slate-600">
                  {item.model_version ? `v${item.model_version}` : "—"}
                </td>
                <td className="px-5 py-3.5 text-xs text-slate-500">
                  {formatDateTime(item.created_at)}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      to={`/app/predictions/history/${item.id}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      View
                    </Link>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => onRequestDelete(item)}
                      aria-label={`Delete prediction ${item.id}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="divide-y divide-slate-200 md:hidden">
        {items.map((item) => (
          <div key={item.id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                  {item.prediction_type || "Prediction"}
                </p>
                <p className="mt-0.5 text-base font-semibold text-slate-900">
                  {item.predicted_label || "—"}
                </p>
              </div>
              <span className="text-sm font-semibold text-slate-800">
                {formatProbability(item.positive_probability)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              {item.model_version && <span>v{item.model_version}</span>}
              <span>{formatDateTime(item.created_at)}</span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <Link
                to={`/app/predictions/history/${item.id}`}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                View detail
              </Link>
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => onRequestDelete(item)}
                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50/50 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-600">
          Page <span className="font-semibold text-slate-900">{page}</span> of{" "}
          <span className="font-semibold text-slate-900">{totalPages}</span> ·{" "}
          <span className="font-semibold text-slate-900">{total}</span> total{" "}
          {total === 1 ? "record" : "records"} (size {pageSize})
        </p>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={!canPrev}
            onClick={() => onPageChange(page - 1)}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </Button>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={!canNext}
            onClick={() => onPageChange(page + 1)}
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
