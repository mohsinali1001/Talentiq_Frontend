import { Building2, Briefcase, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { useAuth } from "../../../app/providers/AuthProvider";
import { useJobsQuery } from "../../jobs/hooks/useJobs";
import RecruiterOverviewCards from "../components/RecruiterOverviewCards";
import { useRecruiterOverviewQuery } from "../hooks/useRecruiter";
import { filterRecruiterJobs } from "../schemas/recruiter.schema";

export default function RecruiterDashboardPage() {
  const { user, role } = useAuth();
  const overviewQuery = useRecruiterOverviewQuery();
  const jobsQuery = useJobsQuery({});

  const ownedActiveJobs = filterRecruiterJobs(
    jobsQuery.data,
    user?.id,
    role,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recruiter Dashboard"
        description="Monitor your owned job listings, applicant pipeline funnel, and average AI match scores."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link to="/app/recruiter/company">
              <Button variant="secondary" size="sm">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                My Company
              </Button>
            </Link>
            <Link to="/app/recruiter/jobs/new">
              <Button size="sm">
                <Plus className="h-4 w-4" aria-hidden="true" />
                Post Job
              </Button>
            </Link>
          </div>
        }
      />

      {overviewQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : overviewQuery.isError ? (
        <ErrorState
          error={overviewQuery.error}
          onRetry={overviewQuery.refetch}
        />
      ) : (
        <RecruiterOverviewCards overview={overviewQuery.data} />
      )}

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Active Job Listings ({ownedActiveJobs.length})
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Active jobs returned by{" "}
              <code className="font-mono">GET /jobs</code>. Note: paused or
              closed jobs are excluded from the public listing endpoint.
            </p>
          </div>

          <Link to="/app/recruiter/jobs">
            <Button variant="secondary" size="sm">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Manage Jobs
            </Button>
          </Link>
        </div>

        {jobsQuery.isLoading ? (
          <div className="pt-4">
            <FormCardSkeleton rows={3} />
          </div>
        ) : jobsQuery.isError ? (
          <div className="pt-4">
            <ErrorState error={jobsQuery.error} onRetry={jobsQuery.refetch} />
          </div>
        ) : ownedActiveJobs.length === 0 ? (
          <p className="pt-5 text-sm text-slate-500">
            No active job listings found for your account yet.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {ownedActiveJobs.slice(0, 5).map((job) => (
              <div
                key={job.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {job.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {job.company_name} • {job.location}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    to={`/app/recruiter/jobs/${encodeURIComponent(job.id)}/edit`}
                  >
                    <Button variant="secondary" size="sm">
                      Edit
                    </Button>
                  </Link>
                  <Link
                    to={`/app/recruiter/jobs/${encodeURIComponent(job.id)}/applicants`}
                  >
                    <Button size="sm">Applicant Pipeline</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
