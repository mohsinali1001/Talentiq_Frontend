import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Award } from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import AssessmentTopicList from "../components/AssessmentTopicList";
import {
  useAssessmentTopicsQuery,
  useStartQuizMutation,
} from "../hooks/useAssessments";
import { startQuizSchema } from "../schemas/assessment.schema";

export default function AssessmentTopicsPage() {
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();
  const topicsQuery = useAssessmentTopicsQuery();
  const startMutation = useStartQuizMutation();

  const [startingTopic, setStartingTopic] = useState("");
  const [startError, setStartError] = useState("");

  const isAllowedRole = !isAuthenticated || role === "student" || role === "admin";

  async function handleStartTopic(topic) {
    setStartError("");

    if (!isAuthenticated) {
      navigate("/login", {
        state: { from: { pathname: "/app/student/assessments" } },
      });
      return;
    }

    const parsed = startQuizSchema.safeParse({ topic });
    if (!parsed.success) {
      setStartError(
        parsed.error.issues[0]?.message || "Invalid assessment topic.",
      );
      return;
    }

    setStartingTopic(parsed.data.topic);

    try {
      const quizData = await startMutation.mutateAsync({
        topic: parsed.data.topic,
      });
      navigate(`/app/student/assessments/${encodeURIComponent(quizData.topic)}`, {
        state: { quizData },
      });
    } catch (error) {
      setStartError(
        error?.normalized?.message ||
          error?.message ||
          "Unable to start the selected assessment.",
      );
    } finally {
      setStartingTopic("");
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Skill Assessments"
        description="Test your technical knowledge across published TalentIQ topics and earn verified skill badges."
        actions={
          isAuthenticated && (role === "student" || role === "admin") ? (
            <Link to="/app/student/badges">
              <Button variant="secondary">
                <Award className="h-4 w-4" aria-hidden="true" />
                My Badges
              </Button>
            </Link>
          ) : null
        }
      />

      {startError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {startError}
        </div>
      )}

      {topicsQuery.isLoading ? (
        <FormCardSkeleton rows={4} />
      ) : topicsQuery.isError ? (
        <ErrorState error={topicsQuery.error} onRetry={topicsQuery.refetch} />
      ) : (
        <AssessmentTopicList
          topics={topicsQuery.data}
          startingTopic={startingTopic}
          isAnyStarting={startMutation.isPending}
          canStart={isAllowedRole}
          actionLabel={isAuthenticated ? "Start assessment" : "Sign in to start"}
          onStartTopic={handleStartTopic}
        />
      )}
    </div>
  );
}
