import Card from "../../../components/ui/Card";
import { formatDifficultyLabel } from "../schemas/interview.schema";

export default function InterviewQuestion({
  question,
  currentNumber,
  totalQuestions,
}) {
  if (!question) return null;

  const difficultyLabel = formatDifficultyLabel(question.difficulty);

  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
          {typeof currentNumber === "number" &&
          typeof totalQuestions === "number" &&
          totalQuestions > 0
            ? `Question ${currentNumber} of ${totalQuestions}`
            : `Question #${question.question_id}`}
        </span>

        <div className="flex flex-wrap items-center gap-2">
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

      <h2 className="mt-3 text-lg font-semibold leading-7 text-slate-900">
        {question.question}
      </h2>
    </Card>
  );
}
