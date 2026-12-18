import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import QuizProgress from "../components/QuizProgress";
import QuizQuestion from "../components/QuizQuestion";
import QuizResult from "../components/QuizResult";
import {
  useStartQuizMutation,
  useSubmitQuizMutation,
} from "../hooks/useAssessments";
import {
  formatTopicTitle,
  startQuizSchema,
  submitQuizSchema,
} from "../schemas/assessment.schema";

export default function QuizSessionPage() {
  const { sessionId } = useParams();
  const location = useLocation();
  const toast = useToast();

  const startMutation = useStartQuizMutation();
  const submitMutation = useSubmitQuizMutation();

  const [quizData, setQuizData] = useState(
    () => location.state?.quizData || null,
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [quizResult, setQuizResult] = useState(null);

  const decodedTopic = sessionId ? decodeURIComponent(sessionId) : "";
  const questions = Array.isArray(quizData?.questions)
    ? quizData.questions
    : [];
  const currentQuestion = questions[currentIndex] || null;

  async function handleStartOrRestartTopic() {
    setSubmitError("");
    const parsed = startQuizSchema.safeParse({ topic: decodedTopic });
    if (!parsed.success) {
      setSubmitError(
        parsed.error.issues[0]?.message || "Invalid assessment topic.",
      );
      return;
    }

    try {
      const started = await startMutation.mutateAsync({
        topic: parsed.data.topic,
      });
      setQuizData(started);
      setCurrentIndex(0);
      setAnswers({});
      setQuizResult(null);
    } catch (error) {
      setSubmitError(
        error?.normalized?.message ||
          error?.message ||
          "Unable to start this assessment topic.",
      );
    }
  }

  function handleSelectOption(questionId, optionIndex) {
    setSubmitError("");
    setAnswers((current) => ({
      ...current,
      [String(questionId)]: optionIndex,
    }));
  }

  async function handleSubmitQuiz() {
    if (!quizData?.topic) return;
    setSubmitError("");

    const parsed = submitQuizSchema.safeParse({
      topic: quizData.topic,
      answers,
    });

    if (!parsed.success) {
      setSubmitError(
        parsed.error.issues[0]?.message ||
          "Please select at least one answer before submitting.",
      );
      return;
    }

    try {
      const result = await submitMutation.mutateAsync(parsed.data);
      setQuizResult(result);
      toast.success(
        "Assessment submitted",
        `Score: ${result.score_pct}% (${result.correct_count}/${result.total_questions})`,
      );
    } catch (error) {
      setSubmitError(
        error?.normalized?.message ||
          error?.message ||
          "Unable to submit assessment. Your answers are preserved.",
      );
    }
  }

  if (quizResult) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={`${formatTopicTitle(quizResult.topic)} Assessment`}
          description="Official assessment result recorded by TalentIQ."
        />
        <QuizResult result={quizResult} />
      </div>
    );
  }

  if (!quizData || questions.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={
            decodedTopic
              ? `${formatTopicTitle(decodedTopic)} Assessment`
              : "Skill Assessment"
          }
          description="Assessment questions are generated per attempt and are not persisted mid-quiz across page reloads."
          actions={
            <Link to="/app/student/assessments">
              <Button variant="secondary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Assessment catalogue
              </Button>
            </Link>
          }
        />

        {submitError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {submitError}
          </div>
        )}

        <Card className="p-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            No active quiz questions loaded
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
            Unfinished quiz attempts cannot be resumed after refreshing the
            page. Start a new attempt or return to the topic catalogue.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {decodedTopic && (
              <Button
                isLoading={startMutation.isPending}
                onClick={handleStartOrRestartTopic}
              >
                Start {formatTopicTitle(decodedTopic)} quiz
              </Button>
            )}
            <Link to="/app/student/assessments">
              <Button variant="secondary">Browse topics</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const answeredCount = questions.filter(
    (q) => answers[String(q.id)] !== undefined,
  ).length;
  const isLast = currentIndex === questions.length - 1;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${formatTopicTitle(quizData.topic)} Assessment`}
        description="Select one answer for each question, then submit to record your score."
        actions={
          <Link to="/app/student/assessments">
            <Button variant="secondary" disabled={submitMutation.isPending}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Exit to topics
            </Button>
          </Link>
        }
      />

      {submitError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {submitError}
        </div>
      )}

      <QuizProgress
        questions={questions}
        currentIndex={currentIndex}
        answers={answers}
        disabled={submitMutation.isPending}
        onSelectIndex={setCurrentIndex}
      />

      <QuizQuestion
        question={currentQuestion}
        selectedOptionIndex={
          currentQuestion ? answers[String(currentQuestion.id)] : undefined
        }
        disabled={submitMutation.isPending}
        onSelectOption={handleSelectOption}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-6 py-4">
        <Button
          type="button"
          variant="secondary"
          disabled={currentIndex === 0 || submitMutation.isPending}
          onClick={() => setCurrentIndex((idx) => Math.max(0, idx - 1))}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Previous
        </Button>

        <div className="flex flex-wrap items-center gap-3">
          {!isLast && (
            <Button
              type="button"
              variant="secondary"
              disabled={submitMutation.isPending}
              onClick={() =>
                setCurrentIndex((idx) =>
                  Math.min(questions.length - 1, idx + 1),
                )
              }
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}

          <Button
            type="button"
            disabled={answeredCount === 0}
            isLoading={submitMutation.isPending}
            onClick={handleSubmitQuiz}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {submitMutation.isPending
              ? "Submitting..."
              : `Submit assessment (${answeredCount}/${questions.length})`}
          </Button>
        </div>
      </div>
    </div>
  );
}
