import { useMemo } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import Button from "../../../components/ui/Button";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import JobApplicationForm from "../components/JobApplicationForm";
import JobDetailsView from "../components/JobDetailsView";
import {
  useJobDetailQuery,
  useMyApplicationsQuery,
  useSavedJobsQuery,
} from "../hooks/useJobs";
import { extractSavedJobRecord } from "../schemas/jobs.schema";

export default function JobDetailsPage() {
  const { jobId } = useParams();
  const location = useLocation();
  const { isAuthenticated, role } = useAuth();
  const canUseStudentActions = Boolean(
    isAuthenticated && (role === "student" || role === "admin"),
  );

  const detailQuery = useJobDetailQuery(jobId);
  const savedJobsQuery = useSavedJobsQuery({ enabled: canUseStudentActions });
  const applicationsQuery = useMyApplicationsQuery({
    enabled: canUseStudentActions,
  });

  const isSaved = useMemo(() => {
    const rows = Array.isArray(savedJobsQuery.data) ? savedJobsQuery.data : [];
    return rows.some((row) => extractSavedJobRecord(row).jobId === jobId);
  }, [savedJobsQuery.data, jobId]);

  const existingApplication = useMemo(() => {
    const apps = Array.isArray(applicationsQuery.data)
      ? applicationsQuery.data
      : [];
    return apps.find((app) => app.job_id === jobId) || null;
  }, [applicationsQuery.data, jobId]);

  const backHref = location.pathname.startsWith("/app")
    ? "/app/jobs"
    : "/jobs";

  function handleJumpToApply() {
    const section = document.getElementById("apply-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Link to={backHref}>
          <Button variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Job Board
          </Button>
        </Link>
      </div>

      {detailQuery.isLoading ? (
        <FormCardSkeleton rows={6} />
      ) : detailQuery.isError ? (
        <ErrorState error={detailQuery.error} onRetry={detailQuery.refetch} />
      ) : !detailQuery.data ? (
        <ErrorState
          error={{ status: 404, message: "Job listing not found." }}
          onRetry={detailQuery.refetch}
        />
      ) : (
        <div className="space-y-6">
          <JobDetailsView
            job={detailQuery.data}
            isSaved={isSaved}
            alreadyApplied={Boolean(existingApplication)}
            onJumpToApply={handleJumpToApply}
          />

          <JobApplicationForm
            job={detailQuery.data}
            existingApplication={existingApplication}
          />
        </div>
      )}
    </div>
  );
}
