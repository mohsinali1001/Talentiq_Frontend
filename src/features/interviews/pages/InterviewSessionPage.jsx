import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, History } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useToast } from "../../../app/providers/toastContext";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import InterviewAnswerForm from "../components/InterviewAnswerForm";
import InterviewDetailView from "../components/InterviewDetailView";
import InterviewFeedback from "../components/InterviewFeedback";
import InterviewQuestion from "../components/InterviewQuestion";
import {
  useInterviewDetailQuery,
  useSubmitInterviewAnswerMutation,
} from "../hooks/useInterviews";

export default function InterviewSessionPage() {
  const { sessionId } = useParams();
  const toast = useToast();
  const detailQuery = useInterviewDetailQuery(sessionId);
  const submitMutation = useSubmitInterviewAnswerMutation(sessionId);

  const [pendingFeedback, setPendingFeedback] = useState(null);

  const session = detailQuery.data?.session || null;
  const answers = Array.isArray(detailQuery.data?.answers)
    ? detailQuery.data.answers
    : [];
  const questions = Array.isArray(session?.questions) ? session.questions : [];

  const answeredQuestionIds = new Set(answers.map((item) => item.question_id));
  const nextQuestionIndex = questions.findIndex(
    (q) => !answeredQuestionIds.has(q.question_id),
  );
  const currentQuestion =
    nextQuestionIndex >= 0 ? questions[nextQuestionIndex] : null;

  const isCompleted =
    session?.status === "completed" ||
    (questions.length > 0 && nextQuestionIndex === -1);

  async function handleAnswerSubmit(payload) {
    const evaluation = await submitMutation.mutateAsync(payload);
    setPendingFeedback({
      questionId: payload.question_id,
      questionText: currentQuestion?.question || "",
      evaluation,
    });
    toast.success("Answer evaluated.");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={session?.target_role ? `Mock Interview: ${session.target_role}` : "Mock Interview Session"}
        description={
          isCompleted && !pendingFeedback
            ? "Review your completed session summary, submitted responses, and per-question evaluations."
            : "Answer each question carefully. After submitting, review your evaluation before moving on."
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <Link to="/app/student/interviews/history">
              <Button variant="secondary" size="sm">
                <History className="h-4 w-4" aria-hidden="true" />
                History
              </Button>
            </Link>
            <Link to="/app/student/interviews">
              <Button variant="secondary" size="sm">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Setup
              </Button>
            </Link>
          </div>
        }
      />

      {detailQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : detailQuery.isError ? (
        <ErrorState error={detailQuery.error} onRetry={detailQuery.refetch} />
      ) : !session ? (
        <ErrorState
          error={{ message: "Interview session details could not be loaded." }}
          onRetry={detailQuery.refetch}
        />
      ) : pendingFeedback ? (
        <div className="space-y-5">
          {pendingFeedback.questionText && (
            <Card className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Submitted Question #{pendingFeedback.questionId}
              </p>
              <p className="mt-1 text-base font-semibold text-slate-900">
                {pendingFeedback.questionText}
              </p>
            </Card>
          )}

          <InterviewFeedback evaluation={pendingFeedback.evaluation} />

          <div className="flex justify-end">
            <Button
              type="button"
              onClick={() => setPendingFeedback(null)}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>View Final Session Summary</span>
                </>
              ) : (
                <>
                  <span>Next Question</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        </div>
      ) : isCompleted ? (
        <InterviewDetailView session={session} answers={answers} />
      ) : currentQuestion ? (
        <div className="space-y-5">
          {questions.length > 0 && (
            <Card className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600">
                <span>
                  Progress: {answeredQuestionIds.size} of {questions.length}{" "}
                  answered
                </span>
                <span>
                  {Math.round((answeredQuestionIds.size / questions.length) * 100)}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{
                    width: `${Math.round((answeredQuestionIds.size / questions.length) * 100)}%`,
                  }}
                />
              </div>
            </Card>
          )}

          <InterviewQuestion
            question={currentQuestion}
            currentNumber={nextQuestionIndex + 1}
            totalQuestions={questions.length}
          />

          <InterviewAnswerForm
            key={currentQuestion.question_id}
            questionId={currentQuestion.question_id}
            isSubmittingAnswer={submitMutation.isPending}
            onSubmitAnswer={handleAnswerSubmit}
          />
        </div>
      ) : (
        <InterviewDetailView session={session} answers={answers} />
      )}
    </div>
  );
}
