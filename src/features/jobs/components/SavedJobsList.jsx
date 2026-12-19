import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../../../components/ui/Card";
import { formatDate } from "../../../lib/utils/formatters";
import { extractSavedJobRecord } from "../schemas/jobs.schema";
import JobCard from "./JobCard";
import JobSaveButton from "./JobSaveButton";

export default function SavedJobsList({
  savedRows = [],
  detailBasePath = "/app/jobs",
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {savedRows.map((row) => {
        const record = extractSavedJobRecord(row);
        const key = record.savedId || record.jobId;

        if (record.job) {
          return (
            <JobCard
              key={key}
              job={record.job}
              isSaved
              savedAt={record.savedAt}
              detailBasePath={detailBasePath}
            />
          );
        }

        return (
          <Card key={key} className="flex flex-col justify-between p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Saved Job Listing
                </h3>
                {record.jobId && (
                  <p className="mt-1 font-mono text-xs text-slate-500">
                    ID: {record.jobId}
                  </p>
                )}
              </div>
              {record.jobId && <JobSaveButton jobId={record.jobId} isSaved />}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-500">
              {record.savedAt ? (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Saved {formatDate(record.savedAt)}
                </span>
              ) : (
                <span />
              )}

              {record.jobId && (
                <Link
                  to={`${detailBasePath}/${encodeURIComponent(record.jobId)}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  <span>View details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
