import { ArrowDown, CheckCircle2, Clock, Compass, Flag, Info } from "lucide-react";
import Card from "../../../components/ui/Card";
import { ALGORITHM_LABELS } from "../schemas/careerPath.schema";

const STATUS_BADGES = {
  found: {
    label: "Path Found",
    classes: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  already_qualified: {
    label: "Already Qualified",
    classes: "border-blue-200 bg-blue-50 text-blue-800",
  },
  no_path: {
    label: "No Path Found",
    classes: "border-amber-200 bg-amber-50 text-amber-800",
  },
};

export default function CareerPathResult({ result }) {
  if (!result) return null;

  const badge = STATUS_BADGES[result.status] || {
    label: result.status || "Result",
    classes: "border-slate-200 bg-slate-100 text-slate-700",
  };

  const steps = Array.isArray(result.path) ? result.path : [];
  const knownSkills = Array.isArray(result.known_skills)
    ? result.known_skills
    : [];
  const skillGap = Array.isArray(result.skill_gap) ? result.skill_gap : [];
  const metrics = result.metrics || null;

  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-base font-semibold text-slate-900">
              {result.role?.role_name || "Career Path Result"}
            </h2>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge.classes}`}
            >
              {badge.label}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Algorithm:{" "}
            <span className="font-medium text-slate-700">
              {ALGORITHM_LABELS[result.algorithm] || result.algorithm}
            </span>
            {result.role?.goal_skill_slug && (
              <>
                {" "}
                · Target goal node:{" "}
                <span className="font-mono text-slate-700">
                  {result.role.goal_skill_slug}
                </span>
              </>
            )}
          </p>
        </div>

        {typeof result.total_effort_weeks === "number" && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-right">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Total Effort
            </p>
            <p className="text-lg font-semibold text-slate-900">
              {result.total_effort_weeks} weeks
            </p>
          </div>
        )}
      </div>

      {result.message && (
        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 text-sm text-blue-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
          <p>{result.message}</p>
        </div>
      )}

      {/* Known skills & Skill gap */}
      {(knownSkills.length > 0 || skillGap.length > 0) && (
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Recognized starting skills ({knownSkills.length})
            </p>
            {knownSkills.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                No qualifying skills at or above the backend proficiency
                threshold; search started from entry skills.
              </p>
            ) : (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {knownSkills.map((slug) => (
                  <span
                    key={slug}
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800"
                  >
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    {slug}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Required skill gap ({skillGap.length})
            </p>
            {skillGap.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                No missing required skills for this role.
              </p>
            ) : (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {skillGap.map((skill) => (
                  <span
                    key={skill.id || skill.slug}
                    className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-900"
                  >
                    {skill.skill_name} ({skill.effort_weeks}w)
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Ordered Progression Steps */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-slate-900">
          Recommended learning progression ({steps.length}{" "}
          {steps.length === 1 ? "step" : "steps"})
        </h3>

        {steps.length === 0 ? (
          <div className="mt-3 rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
            <Compass className="mx-auto mb-2 h-5 w-5 text-slate-400" aria-hidden="true" />
            {result.status === "already_qualified"
              ? "No additional learning steps are required—you already meet the goal skill."
              : "No learning path steps were returned for this query."}
          </div>
        ) : (
          <ol className="mt-4 space-y-3">
            {steps.map((step, index) => {
              const isGoal = step.slug === result.role?.goal_skill_slug;
              return (
                <li key={step.slug || step.order}>
                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                        isGoal
                          ? "bg-emerald-600 text-white"
                          : "bg-blue-600 text-white"
                      }`}
                    >
                      {isGoal ? (
                        <Flag className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        step.order
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {step.skill_name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {step.category}
                            {isGoal ? " · Target goal skill" : ""}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 font-medium">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {step.effort_weeks}w
                          </span>
                          <span className="text-slate-500">
                            Cumulative: {step.cumulative_weeks}w
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="flex justify-center py-1 text-slate-400">
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {/* Backend Search Metrics */}
      {metrics && (
        <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-200 pt-4 text-center">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5">
            <dt className="text-[11px] text-slate-500">Nodes expanded</dt>
            <dd className="mt-0.5 text-sm font-semibold text-slate-900">
              {metrics.nodes_expanded ?? "—"}
            </dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5">
            <dt className="text-[11px] text-slate-500">Max frontier</dt>
            <dd className="mt-0.5 text-sm font-semibold text-slate-900">
              {metrics.max_frontier_size ?? "—"}
            </dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5">
            <dt className="text-[11px] text-slate-500">Execution time</dt>
            <dd className="mt-0.5 text-sm font-semibold text-slate-900">
              {typeof metrics.execution_ms === "number"
                ? `${metrics.execution_ms} ms`
                : "—"}
            </dd>
          </div>
        </dl>
      )}
    </Card>
  );
}
