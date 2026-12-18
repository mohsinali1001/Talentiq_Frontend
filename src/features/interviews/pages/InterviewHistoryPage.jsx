import { Mic, Play } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import InterviewHistoryList from "../components/InterviewHistoryList";
import { useInterviewHistoryQuery } from "../hooks/useInterviews";

export default function InterviewHistoryPage() {
  const navigate = useNavigate();
  const historyQuery = useInterviewHistoryQuery();
  const sessions = Array.isArray(historyQuery.data) ? historyQuery.data : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mock Interview History"
        description="Review your past and in-progress mock interview sessions, overall scores, ratings, and per-question feedback."
        actions={
          <Link to="/app/student/interviews">
            <Button>
              <Play className="h-4 w-4" aria-hidden="true" />
              New Mock Interview
            </Button>
          </Link>
        }
      />

      {historyQuery.isLoading ? (
        <FormCardSkeleton rows={4} />
      ) : historyQuery.isError ? (
        <ErrorState error={historyQuery.error} onRetry={historyQuery.refetch} />
      ) : sessions.length === 0 ? (
        <EmptyState
          icon={Mic}
          title="No mock interviews yet"
          description="Start a mock interview session to practice answering technical and behavioral questions and track your scores."
          actionLabel="Start mock interview"
          onAction={() => navigate("/app/student/interviews")}
        />
      ) : (
        <InterviewHistoryList sessions={sessions} />
      )}
    </div>
  );
}
