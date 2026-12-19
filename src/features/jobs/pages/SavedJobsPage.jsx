import { Bookmark, Briefcase } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import SavedJobsList from "../components/SavedJobsList";
import { useSavedJobsQuery } from "../hooks/useJobs";

export default function SavedJobsPage() {
  const navigate = useNavigate();
  const savedJobsQuery = useSavedJobsQuery();
  const savedRows = Array.isArray(savedJobsQuery.data)
    ? savedJobsQuery.data
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Saved Jobs"
        description="Manage the job listings you bookmarked to revisit or apply to later."
        actions={
          <Link to="/app/jobs">
            <Button variant="secondary">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Browse Jobs
            </Button>
          </Link>
        }
      />

      {savedJobsQuery.isLoading ? (
        <FormCardSkeleton rows={4} />
      ) : savedJobsQuery.isError ? (
        <ErrorState
          error={savedJobsQuery.error}
          onRetry={savedJobsQuery.refetch}
        />
      ) : savedRows.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No saved jobs yet"
          description="Save job postings from the job board or job details page to keep track of roles you want to apply for."
          actionLabel="Browse jobs"
          onAction={() => navigate("/app/jobs")}
        />
      ) : (
        <div className="space-y-4">
          <p className="text-xs font-medium text-slate-500">
            {savedRows.length} saved {savedRows.length === 1 ? "job" : "jobs"}
          </p>
          <SavedJobsList savedRows={savedRows} detailBasePath="/app/jobs" />
        </div>
      )}
    </div>
  );
}
