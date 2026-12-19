import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";
import JobApplicationStatus from "../../jobs/components/JobApplicationStatus";
import { AI_TIER_META } from "../schemas/recruiter.schema";

export default function ApplicantPipelineTable({
  jobId,
  applicants = [],
  selectedIds = new Set(),
  onToggleSelect,
  onToggleSelectAll,
}) {
  const allVisibleSelected =
    applicants.length > 0 &&
    applicants.every((app) => selectedIds.has(app.id));

  return (
    <div className="space-y-4">
      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {applicants.map((app) => {
          const isSelected = selectedIds.has(app.id);
          const tierMeta = AI_TIER_META[app.ai_tier] || null;
          const matchedCount = Array.isArray(app.matched_skills)
            ? app.matched_skills.length
            : 0;
          const missingCount = Array.isArray(app.missing_skills)
            ? app.missing_skills.length
            : 0;

          return (
            <Card key={app.id} className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <label className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleSelect(app.id)}
                    aria-label={`Select application ${app.id}`}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <p className="font-mono text-xs font-semibold text-slate-900">
                      Student: {app.student_id?.slice(0, 8)}…
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                      App: {app.id?.slice(0, 8)}…
                    </p>
                  </div>
                </label>

                {typeof app.rank === "number" && (
                  <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-white">
                    #{app.rank}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <JobApplicationStatus status={app.status} showProgress={false} />
                {typeof app.ai_score === "number" && (
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
                    {app.ai_score}%
                  </span>
                )}
                {tierMeta && (
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${tierMeta.classes}`}
                  >
                    {tierMeta.label}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-500">
                <span>
                  Skills: {matchedCount} matched / {missingCount} missing
                </span>
                {app.created_at && <span>{formatDateTime(app.created_at)}</span>}
              </div>

              <Link
                to={`/app/recruiter/jobs/${encodeURIComponent(jobId)}/applicants/${encodeURIComponent(app.id)}`}
                className="block"
              >
                <Button variant="secondary" size="sm" className="w-full">
                  <span>Inspect & Update Status</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </Link>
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
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={onToggleSelectAll}
                    aria-label="Select all visible applications"
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-4 py-3">Rank</th>
                <th className="px-4 py-3">Candidate / App ID</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">AI Match</th>
                <th className="px-4 py-3">Skills Alignment</th>
                <th className="px-4 py-3">Applied</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {applicants.map((app) => {
                const isSelected = selectedIds.has(app.id);
                const tierMeta = AI_TIER_META[app.ai_tier] || null;
                const matchedCount = Array.isArray(app.matched_skills)
                  ? app.matched_skills.length
                  : 0;
                const missingCount = Array.isArray(app.missing_skills)
                  ? app.missing_skills.length
                  : 0;

                return (
                  <tr key={app.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3.5">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelect(app.id)}
                        aria-label={`Select application ${app.id}`}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      {typeof app.rank === "number" ? `#${app.rank}` : "—"}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-mono text-xs font-medium text-slate-900">
                        Student: {app.student_id?.slice(0, 8)}…
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">
                        App: {app.id?.slice(0, 8)}…
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <JobApplicationStatus
                        status={app.status}
                        showProgress={false}
                      />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-slate-900">
                          {typeof app.ai_score === "number"
                            ? `${app.ai_score}%`
                            : "—"}
                        </span>
                        {tierMeta && (
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${tierMeta.classes}`}
                          >
                            {tierMeta.label}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      <span className="font-medium text-emerald-700">
                        {matchedCount} matched
                      </span>
                      {" / "}
                      <span className="font-medium text-amber-700">
                        {missingCount} missing
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      {app.created_at ? formatDateTime(app.created_at) : "—"}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <Link
                        to={`/app/recruiter/jobs/${encodeURIComponent(jobId)}/applicants/${encodeURIComponent(app.id)}`}
                      >
                        <Button variant="secondary" size="sm">
                          <span>Inspect</span>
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
