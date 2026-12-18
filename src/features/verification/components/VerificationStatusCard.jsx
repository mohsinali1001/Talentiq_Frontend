import { BadgeCheck, Clock, MessageSquareText, XCircle } from "lucide-react";
import StatusBadge from "../../../components/shared/StatusBadge";
import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";

export default function VerificationStatusCard({ verification }) {
  if (!verification) return null;

  const status = verification.status;
  const isApproved = status === "approved";
  const isRejected = status === "rejected";

  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              isApproved
                ? "bg-emerald-50 text-emerald-600"
                : isRejected
                  ? "bg-red-50 text-red-600"
                  : "bg-amber-50 text-amber-600"
            }`}
          >
            {isApproved ? (
              <BadgeCheck className="h-5 w-5" aria-hidden="true" />
            ) : isRejected ? (
              <XCircle className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Clock className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Current verification status
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {isApproved
                ? "Your academic credentials have been verified by a placement officer."
                : isRejected
                  ? "Your previous request was rejected. Review any remarks below and submit updated details."
                  : "Your request is queued for review by a placement officer or administrator."}
            </p>
          </div>
        </div>

        <StatusBadge status={status} />
      </div>

      {verification.remarks && (
        <div
          className={`mt-5 flex items-start gap-3 rounded-lg border p-4 text-sm ${
            isRejected
              ? "border-red-200 bg-red-50 text-red-800"
              : "border-slate-200 bg-slate-50 text-slate-700"
          }`}
        >
          <MessageSquareText className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Reviewer remarks</p>
            <p className="mt-0.5 whitespace-pre-wrap">{verification.remarks}</p>
          </div>
        </div>
      )}

      <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
            University
          </dt>
          <dd className="mt-1 font-medium text-slate-900">
            {verification.university_name}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Degree
          </dt>
          <dd className="mt-1 font-medium text-slate-900">
            {verification.degree}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Student ID number
          </dt>
          <dd className="mt-1 font-medium text-slate-900">
            {verification.student_id_number}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Batch year
          </dt>
          <dd className="mt-1 text-slate-800">{verification.batch_year}</dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
            CGPA (0–10 scale)
          </dt>
          <dd className="mt-1 text-slate-800">{verification.cgpa}</dd>
        </div>

        {verification.created_at && (
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Submitted
            </dt>
            <dd className="mt-1 text-slate-700">
              {formatDateTime(verification.created_at)}
            </dd>
          </div>
        )}
      </dl>
    </Card>
  );
}
