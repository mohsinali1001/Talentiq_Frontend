import { X } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import JobApplicationStatus from "../../jobs/components/JobApplicationStatus";
import { AI_TIER_META } from "../schemas/recruiter.schema";

export default function CandidateComparisonPanel({ comparisonData, onClose }) {
  const candidates = Array.isArray(comparisonData?.candidates)
    ? comparisonData.candidates
    : [];

  if (!comparisonData || candidates.length === 0) return null;

  return (
    <Card className="border-blue-200 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Candidate Side-by-Side Comparison ({candidates.length})
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Backend-returned comparison metrics and skill alignment (informational
            ATS ranking only).
          </p>
        </div>

        <Button type="button" variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" aria-hidden="true" />
          <span>Close</span>
        </Button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {candidates.map((cand) => {
          const tierMeta = AI_TIER_META[cand.ai_tier] || null;
          const breakdown =
            cand.score_breakdown && typeof cand.score_breakdown === "object"
              ? Object.entries(cand.score_breakdown)
              : [];
          const matched = Array.isArray(cand.matched_skills)
            ? cand.matched_skills
            : [];
          const missing = Array.isArray(cand.missing_skills)
            ? cand.missing_skills
            : [];

          return (
            <div
              key={cand.application_id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-700">
                    Student: {cand.student_id?.slice(0, 8)}…
                  </span>
                  {typeof cand.rank === "number" && (
                    <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-white">
                      Rank #{cand.rank}
                    </span>
                  )}
                </div>

                <JobApplicationStatus status={cand.status} showProgress={false} />

                <div className="flex flex-wrap items-center gap-2">
                  {typeof cand.ai_score === "number" && (
                    <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                      AI Score: {cand.ai_score}%
                    </span>
                  )}
                  {tierMeta && (
                    <span
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${tierMeta.classes}`}
                    >
                      {tierMeta.label}
                    </span>
                  )}
                </div>

                {breakdown.length > 0 && (
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Score Breakdown
                    </p>
                    <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                      {breakdown.map(([key, val]) => (
                        <div key={key} className="flex justify-between gap-2">
                          <dt className="capitalize text-slate-500">{key}</dt>
                          <dd className="font-medium text-slate-900">{val}%</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {matched.length > 0 && (
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
                      Matched ({matched.length})
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {matched.map((s) => (
                        <span
                          key={s}
                          className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-800"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {missing.length > 0 && (
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-700">
                      Missing ({missing.length})
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {missing.map((s) => (
                        <span
                          key={s}
                          className="rounded bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-800"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <p className="font-mono text-[11px] text-slate-400">
                App ID: {cand.application_id}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
