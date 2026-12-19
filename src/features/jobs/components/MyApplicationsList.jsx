import { ArrowRight, Building2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";
import StartConversationButton from "../../messaging/components/StartConversationButton";
import JobApplicationStatus from "./JobApplicationStatus";

export default function MyApplicationsList({
  applications = [],
  jobsById = new Map(),
  detailBasePath = "/app/jobs",
}) {
  return (
    <div className="space-y-4">
      {applications.map((application) => {
        const matchedJob = jobsById.get(application.job_id) || null;
        const jobTitle =
          application.job_title ||
          application.jobs?.title ||
          matchedJob?.title ||
          "Job Listing";
        const companyName =
          application.company_name ||
          application.jobs?.company_name ||
          matchedJob?.company_name ||
          null;
        const matchedSkills = Array.isArray(application.matched_skills)
          ? application.matched_skills
          : [];
        const missingSkills = Array.isArray(application.missing_skills)
          ? application.missing_skills
          : [];
        const hasScore = typeof application.ai_score === "number";

        return (
          <Card key={application.id} className="p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  {jobTitle}
                </h2>

                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                  {companyName && (
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                      <Building2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {companyName}
                    </span>
                  )}
                  {application.created_at && (
                    <span className="inline-flex items-center gap-1.5 text-slate-500">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      Applied {formatDateTime(application.created_at)}
                    </span>
                  )}
                  {!companyName && application.job_id && (
                    <span className="font-mono text-[11px] text-slate-400">
                      Job ID: {application.job_id}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {application.id && (
                  <StartConversationButton
                    applicationId={application.id}
                    label="Message Recruiter"
                  />
                )}
                {application.job_id && (
                  <Link
                    to={`${detailBasePath}/${encodeURIComponent(application.job_id)}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    <span>View job</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <JobApplicationStatus status={application.status} />

              {(hasScore || matchedSkills.length > 0 || missingSkills.length > 0) && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                  {hasScore && (
                    <p className="text-xs font-medium text-slate-700">
                      Resume Match Score:{" "}
                      <span className="font-semibold text-slate-900">
                        {application.ai_score}%
                      </span>
                    </p>
                  )}

                  {matchedSkills.length > 0 && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
                        Matched Skills
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {matchedSkills.map((skill) => (
                          <span
                            key={`matched-${skill}`}
                            className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {missingSkills.length > 0 && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-700">
                        Missing Skills
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {missingSkills.map((skill) => (
                          <span
                            key={`missing-${skill}`}
                            className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
