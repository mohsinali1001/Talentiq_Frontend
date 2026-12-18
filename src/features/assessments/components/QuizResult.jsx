import { Link } from "react-router-dom";
import { Award, CheckCircle2, XCircle } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";
import { formatTopicTitle } from "../schemas/assessment.schema";

export default function QuizResult({ result, topicsPath = "/app/student/assessments" }) {
  if (!result) return null;

  const passed = Boolean(result.passed);

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
              passed
                ? "bg-emerald-50 text-emerald-600"
                : "bg-red-50 text-red-600"
            }`}
          >
            {passed ? (
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            ) : (
              <XCircle className="h-6 w-6" aria-hidden="true" />
            )}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Assessment Completed · {formatTopicTitle(result.topic)}
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">
              {passed ? "Passed — Verified Badge Earned" : "Not Passed"}
            </h2>
            {result.created_at && (
              <p className="mt-1 text-xs text-slate-500">
                Submitted {formatDateTime(result.created_at)}
              </p>
            )}
          </div>
        </div>

        <div
          className={`rounded-xl border px-4 py-2.5 text-left sm:text-right ${
            passed
              ? "border-emerald-200 bg-emerald-50"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <p className="text-xs font-medium text-slate-600">Score</p>
          <p className="text-2xl font-semibold text-slate-900">
            {typeof result.score_pct === "number"
              ? `${result.score_pct}%`
              : "—"}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
          <dt className="text-xs text-slate-500">Correct answers</dt>
          <dd className="mt-1 text-xl font-semibold text-slate-900">
            {typeof result.correct_count === "number"
              ? result.correct_count
              : "—"}
          </dd>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
          <dt className="text-xs text-slate-500">Total questions</dt>
          <dd className="mt-1 text-xl font-semibold text-slate-900">
            {typeof result.total_questions === "number"
              ? result.total_questions
              : "—"}
          </dd>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
          <dt className="text-xs text-slate-500">Result status</dt>
          <dd className="mt-1 text-xl font-semibold text-slate-900">
            {passed ? "Passed" : "Did not pass"}
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
        <Link to={topicsPath}>
          <Button variant="secondary">Back to assessment topics</Button>
        </Link>
        <Link to="/app/student/badges">
          <Button>
            <Award className="h-4 w-4" aria-hidden="true" />
            View verified badges
          </Button>
        </Link>
      </div>
    </Card>
  );
}
