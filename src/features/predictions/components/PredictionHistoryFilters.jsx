import { RotateCcw } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import {
  PAGE_SIZE_OPTIONS,
  PREDICTION_TYPE_OPTIONS,
} from "../schemas/predictions.schema";

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function PredictionHistoryFilters({
  filters,
  dateError,
  onChangeFilter,
  onReset,
}) {
  const hasActiveFilters = Boolean(filters.type || filters.from || filters.to);

  return (
    <Card className="p-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <FormField id="history-type" label="Prediction type">
          <select
            id="history-type"
            value={filters.type}
            onChange={(event) => onChangeFilter("type", event.target.value)}
            className={INPUT_CLASS}
          >
            {PREDICTION_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value || "all"} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="history-from" label="From date">
          <input
            id="history-from"
            type="date"
            value={filters.from}
            onChange={(event) => onChangeFilter("from", event.target.value)}
            className={INPUT_CLASS}
          />
        </FormField>

        <FormField id="history-to" label="To date" error={dateError}>
          <input
            id="history-to"
            type="date"
            value={filters.to}
            onChange={(event) => onChangeFilter("to", event.target.value)}
            className={INPUT_CLASS}
          />
        </FormField>

        <FormField id="history-page-size" label="Rows per page">
          <select
            id="history-page-size"
            value={filters.page_size}
            onChange={(event) =>
              onChangeFilter("page_size", Number(event.target.value))
            }
            className={INPUT_CLASS}
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size} per page
              </option>
            ))}
          </select>
        </FormField>
      </div>

      {hasActiveFilters && (
        <div className="mt-4 flex justify-end border-t border-slate-200 pt-3">
          <Button type="button" size="sm" variant="secondary" onClick={onReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </Button>
        </div>
      )}
    </Card>
  );
}
