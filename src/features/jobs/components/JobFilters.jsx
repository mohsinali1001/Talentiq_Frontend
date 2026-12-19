import { RotateCcw } from "lucide-react";
import Button from "../../../components/ui/Button";
import {
  JOB_TYPES,
  JOB_TYPE_LABELS,
  REMOTE_TYPES,
  REMOTE_TYPE_LABELS,
} from "../schemas/jobs.schema";

const SELECT_CLASSES =
  "rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

export default function JobFilters({
  jobType,
  remoteType,
  hasActiveFilters,
  onJobTypeChange,
  onRemoteTypeChange,
  onClearAll,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div>
        <label htmlFor="job-type-filter" className="sr-only">
          Job type
        </label>
        <select
          id="job-type-filter"
          aria-label="Filter by job type"
          value={jobType}
          onChange={(event) => onJobTypeChange(event.target.value)}
          className={SELECT_CLASSES}
        >
          <option value="">All job types</option>
          {JOB_TYPES.map((type) => (
            <option key={type} value={type}>
              {JOB_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="remote-type-filter" className="sr-only">
          Remote arrangement
        </label>
        <select
          id="remote-type-filter"
          aria-label="Filter by work arrangement"
          value={remoteType}
          onChange={(event) => onRemoteTypeChange(event.target.value)}
          className={SELECT_CLASSES}
        >
          <option value="">All arrangements</option>
          {REMOTE_TYPES.map((type) => (
            <option key={type} value={type}>
              {REMOTE_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <Button type="button" variant="secondary" size="sm" onClick={onClearAll}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear filters</span>
        </Button>
      )}
    </div>
  );
}
