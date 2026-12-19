import { useMemo } from "react";
import { ArrowLeft, Calendar, FileText } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { formatDateTime } from "../../../lib/utils/formatters";
import JobApplicationStatus from "../../jobs/components/JobApplicationStatus";
import { useJobDetailQuery } from "../../jobs/hooks/useJobs";
import StartConversationButton from "../../messaging/components/StartConversationButton";
import ApplicantStatusForm from "../components/ApplicantStatusForm";
import { useJobApplicantsQuery } from "../hooks/useRecruiter";
import { AI_TIER_META } from "../schemas/recruiter.schema";

export default function RecruiterApplicantDetailPage() {
  const { jobId, applicationId } = useParams();
  const jobQuery = useJobDetailQuery(jobId);
  const applicantsQuery = useJobApplicantsQuery(jobId);

  const application = useMemo(() => {
    const list = Array.isArray(applicantsQuery.data)
      ? applicantsQuery.data
      : [];
    return list.find((item) => item.id === applicationId) || null;
  }, [applicantsQuery.data, applicationId]);

  const breakdownEntries =
    application?.score_breakdown &&
    typeof application.score_breakdown === "object"
      ? Object.entries(application.score_breakdown)
      : [];
  const matchedSkills = Array.isArray(application?.matched_skills)
    ? application.matched_skills
    : [];
  const missingSkills = Array.isArray(application?.missing_skills)
    ? application.missing_skills
    : [];
  const tierMeta = application?.ai_tier
    ? AI_TIER_META[application.ai_tier] || null
    : null;

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          jobQuery.data?.title
            ? `Applicant Review — ${jobQuery.data.title}`
            : "Applicant Review"
        }
        description="Inspect backend-returned ATS scoring, submitted cover letter, resume text, and record application status decisions."
        actions={
          <div className="flex flex-wrap gap-2">
            {application?.id && (
              <StartConversationButton
                applicationId={application.id}
                label="Message Candidate"
              />
            )}
            <Link
              to={`/app/recruiter/jobs/${encodeURIComponent(jobId || "")}/applicants`}
            >
              <Button variant="secondary" size="sm">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Applicant Pipeline
              </Button>
            </Link>
          </div>
        }
      />

      {applicantsQuery.isLoading ? (
        <FormCardSkeleton rows={6} />
      ) : applicantsQuery.isError ? (
        <ErrorState
          error={applicantsQuery.error}
          onRetry={applicantsQuery.refetch}
        />
      ) : !application ? (
        <ErrorState
          error={{
            status: 404,
            message: "Application record not found for this job listing.",
          }}
          onRetry={applicantsQuery.refetch}
        />
      ) : (
        <div className="space-y-6">
          {/* Overview & ATS Match */}
          <Card className="p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="font-mono text-sm font-semibold text-slate-900">
                  Student ID: {application.student_id}
                </p>
                <p className="mt-0.5 font-mono text-xs text-slate-500">
                  Application ID: {application.id}
                </p>
                {application.created_at && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Submitted {formatDateTime(application.created_at)}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {typeof application.rank === "number" && (
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                    Rank #{application.rank}
                  </span>
                )}
                {typeof application.ai_score === "number" && (
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                    AI Score: {application.ai_score}%
                  </span>
                )}
                {tierMeta && (
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${tierMeta.classes}`}
                  >
                    {tierMeta.label}
                  </span>
                )}
              </div>
            </div>

            <JobApplicationStatus status={application.status} />

            {breakdownEntries.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  ATS Score Breakdown (Informational Only)
                </h2>
                <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {breakdownEntries.map(([key, value]) => (
                    <div
                      key={key}
                      className="rounded-lg border border-slate-200 bg-white p-3"
                    >
                      <dt className="text-xs capitalize text-slate-500">
                        {key}
                      </dt>
                      <dd className="mt-1 text-base font-bold text-slate-900">
                        {value}%
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {(matchedSkills.length > 0 || missingSkills.length > 0) && (
              <div className="grid gap-4 md:grid-cols-2">
                {matchedSkills.length > 0 && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                      Matched Skills ({matchedSkills.length})
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {matchedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 text-xs font-medium text-emerald-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {missingSkills.length > 0 && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                      Missing Skills ({missingSkills.length})
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {missingSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-amber-200 bg-white px-2 py-0.5 text-xs font-medium text-amber-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </Card>

          {/* Status Update Form */}
          <ApplicantStatusForm jobId={jobId} application={application} />

          {/* Cover Letter */}
          {application.cover_letter && (
            <Card className="p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
                Cover Letter
              </h2>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                {application.cover_letter}
              </p>
            </Card>
          )}

          {/* Resume Text */}
          <Card className="p-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <FileText className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
                Submitted Resume Text
              </h2>
            </div>
            <div className="mt-4 max-h-96 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-800">
              {application.resume_text || "No resume text returned."}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
