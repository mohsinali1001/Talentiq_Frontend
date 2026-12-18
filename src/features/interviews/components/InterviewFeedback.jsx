import { CheckCircle2, MessageSquare, Sparkles, TrendingUp } from "lucide-react";
import Card from "../../../components/ui/Card";

export default function InterviewFeedback({ evaluation, className = "" }) {
  if (!evaluation) return null;

  const strengths = Array.isArray(evaluation.strengths)
    ? evaluation.strengths
    : [];
  const improvements = Array.isArray(evaluation.improvements)
    ? evaluation.improvements
    : [];
  const matchedKeywords = Array.isArray(evaluation.matched_keywords)
    ? evaluation.matched_keywords
    : [];
  const hasScore = typeof evaluation.score === "number";

  return (
    <Card className={`p-5 ${className}`.trim()}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-slate-900">
            Answer Evaluation
          </h3>
        </div>

        {hasScore && (
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            Score: {evaluation.score} / 10
          </span>
        )}
      </div>

      {evaluation.feedback && (
        <p className="mt-4 text-sm leading-6 text-slate-700">
          {evaluation.feedback}
        </p>
      )}

      {(strengths.length > 0 || improvements.length > 0) && (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {strengths.length > 0 && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Strengths</span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-emerald-950">
                {strengths.map((item, index) => (
                  <li key={`strength-${index}`}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {improvements.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-800">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Areas to Improve</span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-amber-950">
                {improvements.map((item, index) => (
                  <li key={`improvement-${index}`}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {matchedKeywords.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Matched Keywords</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {matchedKeywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
