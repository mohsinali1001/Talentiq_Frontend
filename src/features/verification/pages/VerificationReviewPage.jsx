import { useMemo, useState } from "react";
import { CheckCircle2, ClipboardCheck, XCircle } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import ConfirmDialog from "../../../components/shared/ConfirmDialog";
import PageHeader from "../../../components/shared/PageHeader";
import StatusBadge from "../../../components/shared/StatusBadge";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { formatDateTime } from "../../../lib/utils/formatters";
import {
  useReviewVerificationMutation,
  useVerificationsQueueQuery,
} from "../hooks/useVerification";
import {
  VERIFICATION_STATUS_FILTERS,
  verificationReviewSchema,
} from "../schemas/verification.schema";

export default function VerificationReviewPage() {
  const toast = useToast();
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [remarks, setRemarks] = useState("");
  const [remarksError, setRemarksError] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [pendingDecision, setPendingDecision] = useState(null);

  const queueQuery = useVerificationsQueueQuery(statusFilter);
  const reviewMutation = useReviewVerificationMutation();

  const records = useMemo(
    () => (Array.isArray(queueQuery.data) ? queueQuery.data : []),
    [queueQuery.data],
  );

  const selectedRecord = useMemo(() => {
    if (records.length === 0) return null;
    if (selectedStudentId) {
      const found = records.find((r) => r.student_id === selectedStudentId);
      if (found) return found;
    }
    return records[0];
  }, [records, selectedStudentId]);

  function handleSelectRecord(record) {
    setSelectedStudentId(record.student_id);
    setRemarks(record.remarks || "");
    setRemarksError("");
    setReviewError("");
  }

  function handleOpenDecisionConfirm(decision) {
    setRemarksError("");
    setReviewError("");

    const trimmed = remarks.trim();
    const parsed = verificationReviewSchema.safeParse({
      decision,
      remarks: trimmed ? trimmed : null,
    });

    if (!parsed.success) {
      setRemarksError(
        parsed.error.issues[0]?.message || "Invalid review details.",
      );
      return;
    }

    setPendingDecision(parsed.data);
  }

  async function handleConfirmReview() {
    if (!selectedRecord || !pendingDecision) return;
    setReviewError("");

    try {
      await reviewMutation.mutateAsync({
        studentId: selectedRecord.student_id,
        payload: pendingDecision,
      });

      const actionWord =
        pendingDecision.decision === "approved" ? "approved" : "rejected";

      toast.success(
        `Verification ${actionWord}`,
        `Student ID ${selectedRecord.student_id_number} has been ${actionWord}.`,
      );

      setPendingDecision(null);
    } catch (error) {
      setReviewError(
        error?.normalized?.message ||
          error?.message ||
          "Unable to submit verification decision.",
      );
      setPendingDecision(null);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Verification Review Queue"
        description="Review student university verification requests and record approval or rejection decisions."
      />

      {/* Status Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter verification requests by status"
      >
        {VERIFICATION_STATUS_FILTERS.map((filter) => (
          <button
            key={filter.value || "all"}
            type="button"
            role="tab"
            aria-selected={statusFilter === filter.value}
            onClick={() => {
              setStatusFilter(filter.value);
              setReviewError("");
            }}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
              statusFilter === filter.value
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {queueQuery.isLoading ? (
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <FormCardSkeleton rows={5} />
          </div>
          <div className="lg:col-span-2">
            <FormCardSkeleton rows={4} />
          </div>
        </div>
      ) : queueQuery.isError ? (
        <ErrorState error={queueQuery.error} onRetry={queueQuery.refetch} />
      ) : records.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title="No verification requests found"
          description={
            statusFilter
              ? `There are currently no verification requests with status "${statusFilter}".`
              : "There are currently no student verification requests in the queue."
          }
          actionLabel={statusFilter ? "View all requests" : undefined}
          onAction={statusFilter ? () => setStatusFilter("") : undefined}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Queue List */}
          <Card className="overflow-hidden lg:col-span-3">
            <div className="border-b border-slate-200 px-5 py-4">
              <h2 className="text-sm font-semibold text-slate-900">
                Requests ({records.length})
              </h2>
            </div>

            <div className="divide-y divide-slate-200">
              {records.map((record) => {
                const isSelected =
                  selectedRecord?.student_id === record.student_id;

                return (
                  <button
                    key={record.id || record.student_id}
                    type="button"
                    onClick={() => handleSelectRecord(record)}
                    className={`flex w-full flex-col gap-2 px-5 py-4 text-left transition sm:flex-row sm:items-center sm:justify-between ${
                      isSelected ? "bg-blue-50/70" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-slate-900">
                          {record.student_id_number}
                        </span>
                        <span className="text-xs text-slate-400">•</span>
                        <span className="truncate text-sm text-slate-700">
                          {record.university_name}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        {record.degree} · Batch {record.batch_year} · CGPA{" "}
                        {record.cgpa}
                      </p>
                      {record.created_at && (
                        <p className="text-xs text-slate-400">
                          Submitted {formatDateTime(record.created_at)}
                        </p>
                      )}
                    </div>

                    <div className="shrink-0">
                      <StatusBadge status={record.status} />
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Selected Request Detail & Review Panel */}
          {selectedRecord && (
            <Card className="h-fit p-6 lg:col-span-2">
              <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Request details
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Student ID: {selectedRecord.student_id_number}
                  </p>
                </div>
                <StatusBadge status={selectedRecord.status} />
              </div>

              {reviewError && (
                <div
                  role="alert"
                  className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                >
                  {reviewError}
                </div>
              )}

              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    University
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900">
                    {selectedRecord.university_name}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Degree
                  </dt>
                  <dd className="mt-0.5 text-slate-800">
                    {selectedRecord.degree}
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Batch year
                    </dt>
                    <dd className="mt-0.5 text-slate-800">
                      {selectedRecord.batch_year}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      CGPA (0–10)
                    </dt>
                    <dd className="mt-0.5 text-slate-800">
                      {selectedRecord.cgpa}
                    </dd>
                  </div>
                </div>

                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Student account ID
                  </dt>
                  <dd className="mt-0.5 break-all font-mono text-xs text-slate-600">
                    {selectedRecord.student_id}
                  </dd>
                </div>

                {selectedRecord.created_at && (
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Submitted
                    </dt>
                    <dd className="mt-0.5 text-xs text-slate-600">
                      {formatDateTime(selectedRecord.created_at)}
                    </dd>
                  </div>
                )}

                {selectedRecord.remarks && (
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Saved remarks
                    </dt>
                    <dd className="mt-0.5 whitespace-pre-wrap text-xs text-slate-700">
                      {selectedRecord.remarks}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="review-remarks"
                    className="text-sm font-medium text-slate-700"
                  >
                    Review remarks (optional)
                  </label>
                  <span className="text-xs text-slate-400">
                    {remarks.length}/500
                  </span>
                </div>
                <textarea
                  id="review-remarks"
                  rows={3}
                  maxLength={500}
                  value={remarks}
                  disabled={reviewMutation.isPending}
                  onChange={(event) => {
                    setRemarks(event.target.value);
                    setRemarksError("");
                  }}
                  placeholder="Explain approval notes or reason for rejection (up to 500 characters)..."
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                {remarksError && (
                  <p
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-600"
                  >
                    {remarksError}
                  </p>
                )}

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    variant="danger"
                    disabled={reviewMutation.isPending}
                    onClick={() => handleOpenDecisionConfirm("rejected")}
                  >
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    Reject
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    disabled={reviewMutation.isPending}
                    onClick={() => handleOpenDecisionConfirm("approved")}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Approve
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(pendingDecision)}
        title={
          pendingDecision?.decision === "approved"
            ? "Approve university verification?"
            : "Reject university verification?"
        }
        description={
          selectedRecord
            ? `This will mark Student ID ${selectedRecord.student_id_number} (${selectedRecord.university_name}) as ${pendingDecision?.decision} and send a notification to the student.`
            : ""
        }
        confirmLabel={
          pendingDecision?.decision === "approved"
            ? "Confirm approval"
            : "Confirm rejection"
        }
        confirmVariant={
          pendingDecision?.decision === "approved" ? "primary" : "danger"
        }
        isLoading={reviewMutation.isPending}
        onConfirm={handleConfirmReview}
        onCancel={() => setPendingDecision(null)}
      >
        {pendingDecision?.remarks && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
            <span className="font-semibold">Remarks:</span>{" "}
            {pendingDecision.remarks}
          </div>
        )}
      </ConfirmDialog>
    </div>
  );
}
