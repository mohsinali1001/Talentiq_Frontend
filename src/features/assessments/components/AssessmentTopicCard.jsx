import { ArrowRight, BookOpen, HelpCircle } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { formatTopicTitle } from "../schemas/assessment.schema";

export default function AssessmentTopicCard({
  topicItem,
  isStarting,
  disabled,
  canStart,
  actionLabel = "Start assessment",
  onStart,
}) {
  const questionCount =
    typeof topicItem.question_count === "number"
      ? topicItem.question_count
      : null;

  return (
    <Card className="flex h-full flex-col justify-between p-5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          {questionCount !== null && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
              <HelpCircle className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              {questionCount} {questionCount === 1 ? "question" : "questions"}
            </span>
          )}
        </div>

        <h2 className="mt-4 text-base font-semibold text-slate-900">
          {formatTopicTitle(topicItem.topic)}
        </h2>
        <p className="mt-0.5 font-mono text-xs text-slate-500">
          {topicItem.topic}
        </p>

        {topicItem.description && (
          <p className="mt-2.5 text-sm leading-6 text-slate-600">
            {topicItem.description}
          </p>
        )}
      </div>

      <div className="mt-5 border-t border-slate-200 pt-4">
        {canStart ? (
          <Button
            type="button"
            className="w-full"
            disabled={disabled}
            isLoading={isStarting}
            onClick={() => onStart(topicItem.topic)}
          >
            <span>{isStarting ? "Starting..." : actionLabel}</span>
            {!isStarting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </Button>
        ) : (
          <p className="text-center text-xs text-slate-500">
            Available for Student and Admin accounts
          </p>
        )}
      </div>
    </Card>
  );
}
