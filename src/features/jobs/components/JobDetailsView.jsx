import {
  Briefcase,
  Building2,
  Calendar,
  MapPin,
  Send,
} from "lucide-react";
import StatusBadge from "../../../components/shared/StatusBadge";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { formatDate } from "../../../lib/utils/formatters";
import {
  formatJobStatusLabel,
  formatJobTypeLabel,
  formatRemoteTypeLabel,
  formatSalaryRange,
} from "../schemas/jobs.schema";
import JobSaveButton from "./JobSaveButton";

function getJobStatusBadgeKey(status) {
  if (status === "active") return "active";
  if (status === "paused") return "pending";
  if (status === "closed") return "rejected";
  return status;
}

export default function JobDetailsView({
  job,
  isSaved = false,
  alreadyApplied = false,
  onJumpToApply,
  onRequireAuth,
}) {
  if (!job) return null;

  const jobTypeLabel = formatJobTypeLabel(job.job_type);
  const remoteTypeLabel = formatRemoteTypeLabel(job.remote_type);
  const salaryLabel = formatSalaryRange(job.min_salary, job.max_salary);
  const statusLabel = formatJobStatusLabel(job.status);
  const skills = Array.isArray(job.required_skills) ? job.required_skills : [];

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {job.title}
              </h1>
              {statusLabel && (
                <StatusBadge
                  status={getJobStatusBadgeKey(job.status)}
                  labelOverride={statusLabel}
                />
              )}
            </div>

            {job.company_name && (
              <p className="mt-2 flex items-center gap-2 text-base font-medium text-slate-700">
                <Building2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{job.company_name}</span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <JobSaveButton
              jobId={job.id}
              isSaved={isSaved}
              size="md"
              onRequireAuth={onRequireAuth}
            />
            {job.status === "active" && onJumpToApply && (
              <Button
                type="button"
                size="md"
                onClick={onJumpToApply}
                variant={alreadyApplied ? "secondary" : "primary"}
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{alreadyApplied ? "Application Submitted" : "Apply Now"}</span>
              </Button>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
          {job.location && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {job.location}
            </span>
          )}
          {jobTypeLabel && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
              <Briefcase className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {jobTypeLabel}
            </span>
          )}
          {remoteTypeLabel && (
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-medium text-blue-700">
              {remoteTypeLabel}
            </span>
          )}
          {salaryLabel && (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-medium text-emerald-800">
              Salary: {salaryLabel}
            </span>
          )}
          {job.created_at && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
              <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Posted {formatDate(job.created_at)}
            </span>
          )}
        </div>
      </Card>

      {skills.length > 0 && (
        <Card className="p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
            Required Skills
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-800"
              >
                {skill}
              </span>
            ))}
          </div>
        </Card>
      )}

      {job.description && (
        <Card className="p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
            Job Description
          </h2>
          <div className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {job.description}
          </div>
        </Card>
      )}
    </div>
  );
}
