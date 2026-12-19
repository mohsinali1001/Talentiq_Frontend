import { ArrowLeft, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { useJobDetailQuery } from "../../jobs/hooks/useJobs";
import RecruiterJobForm from "../components/RecruiterJobForm";

export default function RecruiterJobEditPage() {
  const { jobId } = useParams();
  const { user, role } = useAuth();
  const jobQuery = useJobDetailQuery(jobId);

  const job = jobQuery.data;
  const isOwnerOrAdmin =
    Boolean(job) && (role === "admin" || job.recruiter_id === user?.id);

  return (
    <div className="space-y-6">
      <PageHeader
        title={job?.title ? `Edit Job: ${job.title}` : "Edit Job Listing"}
        description="Update title, description, required skills, location, or job status."
        actions={
          <div className="flex flex-wrap gap-2">
            {jobId && (
              <Link
                to={`/app/recruiter/jobs/${encodeURIComponent(jobId)}/applicants`}
              >
                <Button variant="secondary" size="sm">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Applicant Pipeline
                </Button>
              </Link>
            )}
            <Link to="/app/recruiter/jobs">
              <Button variant="secondary" size="sm">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Recruiter Jobs
              </Button>
            </Link>
          </div>
        }
      />

      {jobQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : jobQuery.isError ? (
        <ErrorState error={jobQuery.error} onRetry={jobQuery.refetch} />
      ) : !job ? (
        <ErrorState
          error={{ status: 404, message: "Job listing not found." }}
          onRetry={jobQuery.refetch}
        />
      ) : !isOwnerOrAdmin ? (
        <ErrorState
          error={{
            status: 403,
            message: "You can only edit job listings owned by your account.",
          }}
        />
      ) : (
        <RecruiterJobForm mode="edit" initialJob={job} />
      )}
    </div>
  );
}
