import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../../../components/ui/Card";
import { formatDate } from "../../../lib/utils/formatters";
import {
  formatJobTypeLabel,
  formatRemoteTypeLabel,
  formatSalaryRange,
} from "../schemas/jobs.schema";
import JobSaveButton from "./JobSaveButton";

export default function JobCard({
  job,
  isSaved = false,
  savedAt = null,
  detailBasePath = "/jobs",
  onRequireAuth,
}) {
  if (!job) return null;

  const jobTypeLabel = formatJobTypeLabel(job.job_type);
  const remoteTypeLabel = formatRemoteTypeLabel(job.remote_type);
  const salaryLabel = formatSalaryRange(job.min_salary, job.max_salary);
  const skills = Array.isArray(job.required_skills) ? job.required_skills : [];
  const visibleSkills = skills.slice(0, 5);
  const extraSkillCount = Math.max(0, skills.length - visibleSkills.length);
  const detailHref = `${detailBasePath}/${encodeURIComponent(job.id)}`;

  return (
    <Card className="flex h-full flex-col justify-between p-5 transition hover:border-slate-300">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={detailHref}
              className="block text-base font-semibold text-slate-900 hover:text-blue-600"
            >
              {job.title}
            </Link>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-600">
              <Building2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="truncate">{job.company_name}</span>
            </p>
          </div>

          <JobSaveButton
            jobId={job.id}
            isSaved={isSaved}
            onRequireAuth={onRequireAuth}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          {job.location && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5">
              <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {job.location}
            </span>
          )}
          {jobTypeLabel && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5">
              <Briefcase className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {jobTypeLabel}
            </span>
          )}
          {remoteTypeLabel && (
            <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-medium text-blue-700">
              {remoteTypeLabel}
            </span>
          )}
          {salaryLabel && (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-800">
              {salaryLabel}
            </span>
          )}
        </div>

        {visibleSkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {visibleSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
              >
                {skill}
              </span>
            ))}
            {extraSkillCount > 0 && (
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                +{extraSkillCount} more
              </span>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          {(savedAt || job.created_at) && (
            <>
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {savedAt
                  ? `Saved ${formatDate(savedAt)}`
                  : `Posted ${formatDate(job.created_at)}`}
              </span>
            </>
          )}
        </div>

        <Link
          to={detailHref}
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          <span>View details</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
