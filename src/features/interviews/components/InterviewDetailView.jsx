import { Award, Calendar, CheckCircle2, HelpCircle, Play } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "../../../components/shared/StatusBadge";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";
import {
  formatDifficultyLabel,
  formatInterviewStatusLabel,
} from "../schemas/interview.schema";
import InterviewFeedback from "./InterviewFeedback";

function getStatusVariantKey(status) {
  if (status === "completed") return "approved";
  if (status === "in_progress") return "pending";
  return status;
}

export default function InterviewDetailView({ session, answers = [] }) {
  if (!session) return null;

  const questions = Array.isArray(session.questions) ? session.questions : [];
  const answerByQuestionId = new Map(
    answers.map((ans) => [ans.question_id, ans]),
  );
  const hasScore = typeof session.overall_score === "number";

  return (
    <div className="space-y-6">
      {/* Summary Header Card */}
      <Card className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-xl font-bold text-slate-900">
                {session.target_role || "Mock Interview Session"}
              </h2>
              <StatusBadge
                status={getStatusVariantKey(session.status)}
                labelOverride={formatInterviewStatusLabel(session.status)}
              />
            </div>

            {session.created_at && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Started {formatDateTime(session.created_at)}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Link to="/app/student/interviews/history">
              <Button variant="secondary" size="sm">
                Interview History
              </Button>
            </Link>
            <Link to="/app/student/interviews">
              <Button size="sm">
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                New Mock Interview
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Questions Answered</span>
            </div>
            <p className="mt-1 text-xl font-bold text-slate-900">
              {answers.length} / {questions.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Overall Score</span>
            </div>
            <p className="mt-1 text-xl font-bold text-slate-900">
              {hasScore ? `${session.overall_score} / 100` : "Pending completion"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Rating</span>
            </div>
            <p className="mt-1 text-xl font-bold text-slate-900">
              {session.rating || "Pending completion"}
            </p>
          </div>
        </div>
      </Card>

      {/* Per-Question Breakdown */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
          Questions & Evaluation
        </h3>

        {questions.length === 0 ? (
          <Card className="p-6 text-center text-sm text-slate-500">
            No questions were returned for this interview session.
          </Card>
        ) : (
          questions.map((question, idx) => {
            const answer = answerByQuestionId.get(question.question_id);
            const difficultyLabel = formatDifficultyLabel(question.difficulty);

            return (
              <Card key={question.question_id ?? idx} className="p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                      Question {idx + 1} of {questions.length}
                    </span>
                    <h4 className="mt-1 text-base font-semibold text-slate-900">
                      {question.question}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {question.category && (
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium capitalize text-slate-700">
                        {question.category}
                      </span>
                    )}
                    {difficultyLabel && (
                      <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                        {difficultyLabel}
                      </span>
                    )}
                  </div>
                </div>

                {answer ? (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Your Answer
                      </p>
                      <p className="mt-1.5 whitespace-pre-wrap text-sm leading-6 text-slate-800">
                        {answer.answer_text}
                      </p>
                    </div>

                    <InterviewFeedback
                      evaluation={answer}
                      className="border-slate-200 shadow-none"
                    />
                  </div>
                ) : (
                  <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                    No answer submitted for this question yet.
                  </p>
                )}
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
