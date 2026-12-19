import { useMemo } from "react";
import { Briefcase, ClipboardList } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import MyApplicationsList from "../components/MyApplicationsList";
import { useJobsQuery, useMyApplicationsQuery } from "../hooks/useJobs";

export default function MyApplicationsPage() {
  const navigate = useNavigate();
  const applicationsQuery = useMyApplicationsQuery();
  const activeJobsQuery = useJobsQuery({}, { staleTime: 60_000 });

  const applications = Array.isArray(applicationsQuery.data)
    ? applicationsQuery.data
    : [];

  const jobsById = useMemo(() => {
    const map = new Map();
    const list = Array.isArray(activeJobsQuery.data)
      ? activeJobsQuery.data
      : [];
    for (const job of list) {
      if (job?.id) {
        map.set(job.id, job);
      }
    }
    return map;
  }, [activeJobsQuery.data]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Applications"
        description="Track your submitted job applications and view their current review stage."
        actions={
          <Link to="/app/jobs">
            <Button variant="secondary">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Browse Jobs
            </Button>
          </Link>
        }
      />

      {applicationsQuery.isLoading ? (
        <FormCardSkeleton rows={4} />
      ) : applicationsQuery.isError ? (
        <ErrorState
          error={applicationsQuery.error}
          onRetry={applicationsQuery.refetch}
        />
      ) : applications.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No applications submitted yet"
          description="Browse open roles on the job board and submit your resume text to start tracking your applications."
          actionLabel="Browse jobs"
          onAction={() => navigate("/app/jobs")}
        />
      ) : (
        <div className="space-y-4">
          <p className="text-xs font-medium text-slate-500">
            {applications.length}{" "}
            {applications.length === 1 ? "application" : "applications"}
          </p>
          <MyApplicationsList
            applications={applications}
            jobsById={jobsById}
            detailBasePath="/app/jobs"
          />
        </div>
      )}
    </div>
  );
}
