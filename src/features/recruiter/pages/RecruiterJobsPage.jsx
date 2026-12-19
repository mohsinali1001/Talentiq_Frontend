import { Briefcase, Building2, Edit3, Plus, Users } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import PageHeader from "../../../components/shared/PageHeader";
import StatusBadge from "../../../components/shared/StatusBadge";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { formatDate } from "../../../lib/utils/formatters";
import { useJobsQuery } from "../../jobs/hooks/useJobs";
import {
  formatJobStatusLabel,
  formatJobTypeLabel,
  formatRemoteTypeLabel,
  formatSalaryRange,
} from "../../jobs/schemas/jobs.schema";
import { filterRecruiterJobs } from "../schemas/recruiter.schema";

export default function RecruiterJobsPage() {
  const navigate = useNavigate();
  const { user, role } = useAuth();
  const jobsQuery = useJobsQuery({});

  const jobs = filterRecruiterJobs(jobsQuery.data, user?.id, role);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recruiter Job Management"
        description="Create new postings, edit existing jobs, and open each job's ATS applicant pipeline."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link to="/app/recruiter/company">
              <Button variant="secondary">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                My Company
              </Button>
            </Link>
            <Link to="/app/recruiter/jobs/new">
              <Button>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Post New Job
              </Button>
            </Link>
          </div>
        }
      />

      <Card className="border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-600">
        Backend note: <code className="font-mono">GET /jobs</code> returns{" "}
        <span className="font-medium text-slate-800">active</span> listings only
        (and has no dedicated <code className="font-mono">DELETE</code>{" "}
        endpoint). Changing a job status to <code className="font-mono">paused</code>{" "}
        or <code className="font-mono">closed</code> removes it from the public
        active list, though direct job ID routes remain accessible.
      </Card>

      {jobsQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : jobsQuery.isError ? (
        <ErrorState error={jobsQuery.error} onRetry={jobsQuery.refetch} />
      ) : jobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title={
            role === "admin"
              ? "No active jobs found"
              : "You have no active job listings"
          }
          description="Create a job posting with optional AI description drafting to start receiving and ranking candidate applications."
          actionLabel="Post New Job"
          onAction={() => navigate("/app/recruiter/jobs/new")}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {jobs.map((job) => {
            const salary = formatSalaryRange(job.min_salary, job.max_salary);
            const skills = Array.isArray(job.required_skills)
              ? job.required_skills
              : [];

            return (
              <Card
                key={job.id}
                className="flex flex-col justify-between p-5 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-semibold text-slate-900">
                        {job.title}
                      </h2>
                      <p className="mt-0.5 text-sm font-medium text-slate-600">
                        {job.company_name}
                      </p>
                    </div>
                    <StatusBadge
                      status={job.status}
                      labelOverride={formatJobStatusLabel(job.status)}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs text-slate-600">
                    {job.location && (
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5">
                        {job.location}
                      </span>
                    )}
                    {job.job_type && (
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5">
                        {formatJobTypeLabel(job.job_type)}
                      </span>
                    )}
                    {job.remote_type && (
                      <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-medium text-blue-700">
                        {formatRemoteTypeLabel(job.remote_type)}
                      </span>
                    )}
                    {salary && (
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-800">
                        {salary}
                      </span>
                    )}
                  </div>

                  {skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {skills.slice(0, 6).map((skill) => (
                        <span
                          key={skill}
                          className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {job.created_at && (
                    <p className="text-xs text-slate-400">
                      Posted {formatDate(job.created_at)}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-3.5">
                  <Link
                    to={`/app/recruiter/jobs/${encodeURIComponent(job.id)}/edit`}
                  >
                    <Button variant="secondary" size="sm">
                      <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </Button>
                  </Link>
                  <Link
                    to={`/app/recruiter/jobs/${encodeURIComponent(job.id)}/applicants`}
                  >
                    <Button size="sm">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Applicants & ATS</span>
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
