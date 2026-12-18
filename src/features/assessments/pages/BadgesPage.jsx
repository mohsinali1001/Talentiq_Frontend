import { Link, useNavigate } from "react-router-dom";
import { Award, BookOpen } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import StatusBadge from "../../../components/shared/StatusBadge";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { formatDateTime } from "../../../lib/utils/formatters";
import VerifiedBadgeCard from "../components/VerifiedBadgeCard";
import { useMyBadgesQuery } from "../hooks/useAssessments";
import { formatTopicTitle } from "../schemas/assessment.schema";

export default function BadgesPage() {
  const navigate = useNavigate();
  const badgesQuery = useMyBadgesQuery();

  const badges = Array.isArray(badgesQuery.data?.badges)
    ? badgesQuery.data.badges
    : [];
  const attempts = Array.isArray(badgesQuery.data?.attempts)
    ? badgesQuery.data.attempts
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Verified Skill Badges"
        description="View verified badges earned from passed skill assessments and review your past quiz attempts."
        actions={
          <Link to="/app/student/assessments">
            <Button variant="secondary">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Take an assessment
            </Button>
          </Link>
        }
      />

      {badgesQuery.isLoading ? (
        <FormCardSkeleton rows={4} />
      ) : badgesQuery.isError ? (
        <ErrorState error={badgesQuery.error} onRetry={badgesQuery.refetch} />
      ) : (
        <div className="space-y-6">
          {/* Verified Badges */}
          {badges.length === 0 ? (
            <EmptyState
              icon={Award}
              title="No verified badges earned yet"
              description="Pass a skill assessment in the topic catalogue to earn a verified skill badge."
              actionLabel="Browse assessments"
              onAction={() => navigate("/app/student/assessments")}
            />
          ) : (
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-600">
                Earned verified badges ({badges.length})
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {badges.map((topic) => (
                  <VerifiedBadgeCard key={topic} topic={topic} />
                ))}
              </div>
            </div>
          )}

          {/* Attempt History */}
          <Card className="overflow-hidden">
            <div className="border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-semibold text-slate-900">
                Assessment attempts ({attempts.length})
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                All recorded quiz attempts returned by the backend.
              </p>
            </div>

            {attempts.length === 0 ? (
              <p className="p-6 text-center text-sm text-slate-500">
                You have not submitted any skill assessments yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-3">Topic</th>
                      <th className="px-5 py-3">Score</th>
                      <th className="px-5 py-3">Correct</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3">Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {attempts.map((attempt) => (
                      <tr key={attempt.id || `${attempt.topic}-${attempt.created_at}`}>
                        <td className="px-5 py-3.5 font-medium text-slate-900">
                          {formatTopicTitle(attempt.topic)}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-slate-900">
                          {typeof attempt.score_pct === "number"
                            ? `${attempt.score_pct}%`
                            : "—"}
                        </td>
                        <td className="px-5 py-3.5 text-slate-700">
                          {attempt.correct_count}/{attempt.total_questions}
                        </td>
                        <td className="px-5 py-3.5">
                          <StatusBadge
                            status={attempt.passed ? "approved" : "rejected"}
                            labelOverride={attempt.passed ? "Passed" : "Not Passed"}
                          />
                        </td>
                        <td className="px-5 py-3.5 text-xs text-slate-500">
                          {formatDateTime(attempt.created_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
