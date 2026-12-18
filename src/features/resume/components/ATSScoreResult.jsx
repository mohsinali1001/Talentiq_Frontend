import { CheckCircle2, Info, XCircle } from "lucide-react";
import Card from "../../../components/ui/Card";

export default function ATSScoreResult({ result }) {
  if (!result) return null;

  const breakdown =
    result.breakdown && typeof result.breakdown === "object"
      ? Object.entries(result.breakdown)
      : [];
  const matchedSkills = Array.isArray(result.matched_skills)
    ? result.matched_skills
    : [];
  const missingSkills = Array.isArray(result.missing_skills)
    ? result.missing_skills
    : [];
  const strengths = Array.isArray(result.strengths) ? result.strengths : [];
  const weaknesses = Array.isArray(result.weaknesses) ? result.weaknesses : [];
  const recommendations = Array.isArray(result.recommendations)
    ? result.recommendations
    : [];

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            ATS Match Analysis
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-semibold text-slate-900">
              {typeof result.overall_score === "number"
                ? `${result.overall_score}%`
                : "Unavailable"}
            </span>
            {result.tier && (
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-slate-700">
                Tier: {result.tier}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Breakdown */}
      {breakdown.length > 0 && (
        <div className="mt-5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
            Component breakdown
          </h3>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {breakdown.map(([key, value]) => (
              <div
                key={key}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-3"
              >
                <dt className="text-xs font-medium capitalize text-slate-500">
                  {key}
                </dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900">
                  {typeof value === "number" ? `${value}%` : String(value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Matched & Missing Skills */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>Matched skills ({matchedSkills.length})</span>
          </div>
          {matchedSkills.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">
              No matched skills reported.
            </p>
          ) : (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {matchedSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-red-800">
            <XCircle className="h-4 w-4 text-red-600" aria-hidden="true" />
            <span>Missing skills ({missingSkills.length})</span>
          </div>
          {missingSkills.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">
              No missing required skills reported.
            </p>
          ) : (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {missingSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      {(strengths.length > 0 || weaknesses.length > 0) && (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {strengths.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Returned strengths
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {strengths.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium capitalize text-slate-800"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {weaknesses.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Returned areas to improve
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {weaknesses.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium capitalize text-amber-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50/70 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-blue-900">
            Recommendations
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-blue-950">
            {recommendations.map((rec) => (
              <li key={rec}>{rec}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-5 text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
        <p>
          ATS analysis is an automated estimate based on the supplied resume and
          job information. It does not guarantee shortlisting or employment.
        </p>
      </div>
    </Card>
  );
}
