import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "../../../components/shared/StatusBadge";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";
import { formatInterviewStatusLabel } from "../schemas/interview.schema";

function getStatusVariantKey(status) {
  if (status === "completed") return "approved";
  if (status === "in_progress") return "pending";
  return status;
}

export default function InterviewHistoryList({ sessions = [] }) {
  return (
    <div className="space-y-4">
      {/* Mobile card list */}
      <div className="space-y-3 md:hidden">
        {sessions.map((session) => {
          const questionCount = Array.isArray(session.questions)
            ? session.questions.length
            : null;
          const hasScore = typeof session.overall_score === "number";

          return (
            <Card key={session.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {session.target_role || "Mock Interview"}
                  </h3>
                  {session.created_at && (
                    <p className="mt-0.5 text-xs text-slate-500">
                      {formatDateTime(session.created_at)}
                    </p>
                  )}
                </div>
                <StatusBadge
                  status={getStatusVariantKey(session.status)}
                  labelOverride={formatInterviewStatusLabel(session.status)}
                />
              </div>

              <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs">
                {questionCount !== null && (
                  <div>
                    <dt className="text-slate-500">Questions</dt>
                    <dd className="font-medium text-slate-900">{questionCount}</dd>
                  </div>
                )}
                {hasScore && (
                  <div>
                    <dt className="text-slate-500">Overall Score</dt>
                    <dd className="font-medium text-slate-900">
                      {session.overall_score} / 100
                    </dd>
                  </div>
                )}
                {session.rating && (
                  <div>
                    <dt className="text-slate-500">Rating</dt>
                    <dd className="font-medium text-slate-900">{session.rating}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-4">
                <Link
                  to={`/app/student/interviews/${encodeURIComponent(session.id)}`}
                >
                  <Button variant="secondary" className="w-full" size="sm">
                    <span>
                      {session.status === "in_progress"
                        ? "Continue Interview"
                        : "View Details"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Desktop table */}
      <Card className="hidden overflow-hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Target Role</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Questions</th>
                <th className="px-5 py-3">Overall Score</th>
                <th className="px-5 py-3">Rating</th>
                <th className="px-5 py-3">Created</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {sessions.map((session) => {
                const questionCount = Array.isArray(session.questions)
                  ? session.questions.length
                  : null;
                const hasScore = typeof session.overall_score === "number";

                return (
                  <tr key={session.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      {session.target_role || "—"}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge
                        status={getStatusVariantKey(session.status)}
                        labelOverride={formatInterviewStatusLabel(session.status)}
                      />
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      {questionCount !== null ? questionCount : "—"}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      {hasScore ? `${session.overall_score} / 100` : "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      {session.rating || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">
                      {session.created_at
                        ? formatDateTime(session.created_at)
                        : "—"}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        to={`/app/student/interviews/${encodeURIComponent(session.id)}`}
                      >
                        <Button variant="secondary" size="sm">
                          <span>
                            {session.status === "in_progress"
                              ? "Continue"
                              : "View details"}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
