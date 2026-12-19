import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Award,
  Download,
  Edit3,
  GitCompare,
  Users,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useToast } from "../../../app/providers/toastContext";
import ConfirmDialog from "../../../components/shared/ConfirmDialog";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { normalizeApiError } from "../../../lib/api/errors";
import { useJobDetailQuery } from "../../jobs/hooks/useJobs";
import {
  APPLICATION_STATUSES,
  APPLICATION_STATUS_META,
} from "../../jobs/schemas/jobs.schema";
import { exportJobApplicationsCsv } from "../api/recruiter.api";
import ApplicantPipelineTable from "../components/ApplicantPipelineTable";
import CandidateComparisonPanel from "../components/CandidateComparisonPanel";
import {
  useBulkUpdateApplicationStatusMutation,
  useCompareCandidatesMutation,
  useJobApplicantsQuery,
  useRankAllCandidatesMutation,
} from "../hooks/useRecruiter";
import {
  bulkApplicationStatusPayloadSchema,
  compareCandidatesPayloadSchema,
  filterAndSortApplicants,
} from "../schemas/recruiter.schema";

export default function RecruiterJobApplicantsPage() {
  const { jobId } = useParams();
  const toast = useToast();

  const jobQuery = useJobDetailQuery(jobId);
  const applicantsQuery = useJobApplicantsQuery(jobId);
  const rankAllMutation = useRankAllCandidatesMutation(jobId);
  const compareMutation = useCompareCandidatesMutation(jobId);
  const bulkStatusMutation = useBulkUpdateApplicationStatusMutation(jobId);

  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("score_desc");
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [bulkTargetStatus, setBulkTargetStatus] = useState("shortlisted");
  const [bulkNotes, setBulkNotes] = useState("");
  const [confirmBulkOpen, setConfirmBulkOpen] = useState(false);
  const [comparisonData, setComparisonData] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  const applicants = useMemo(
    () => (Array.isArray(applicantsQuery.data) ? applicantsQuery.data : []),
    [applicantsQuery.data],
  );

  const visibleApplicants = useMemo(
    () => filterAndSortApplicants(applicants, { statusFilter, sortBy }),
    [applicants, statusFilter, sortBy],
  );

  const validSelectedIds = useMemo(() => {
    const existingSet = new Set(applicants.map((a) => a.id));
    return [...selectedIds].filter((id) => existingSet.has(id));
  }, [applicants, selectedIds]);

  function handleToggleSelect(appId) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(appId)) {
        next.delete(appId);
      } else {
        next.add(appId);
      }
      return next;
    });
  }

  function handleToggleSelectAll() {
    setSelectedIds((prev) => {
      const allSelected =
        visibleApplicants.length > 0 &&
        visibleApplicants.every((item) => prev.has(item.id));
      const next = new Set(prev);
      if (allSelected) {
        for (const item of visibleApplicants) {
          next.delete(item.id);
        }
      } else {
        for (const item of visibleApplicants) {
          next.add(item.id);
        }
      }
      return next;
    });
  }

  async function handleRankAll() {
    try {
      const res = await rankAllMutation.mutateAsync();
      toast.success(
        `Ranked ${res?.ranked_count ?? applicants.length} candidate(s) using backend TF-IDF scoring.`,
      );
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to rank candidates.",
      );
    }
  }

  async function handleCompareSelected() {
    const parsed = compareCandidatesPayloadSchema.safeParse({
      application_ids: validSelectedIds,
    });
    if (!parsed.success) {
      toast.error("Select between 2 and 5 candidates to compare side-by-side.");
      return;
    }

    try {
      const result = await compareMutation.mutateAsync(parsed.data);
      setComparisonData(result);
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to compare selected candidates.",
      );
    }
  }

  async function handleConfirmBulkUpdate() {
    const trimmedNotes = bulkNotes.trim();
    const parsed = bulkApplicationStatusPayloadSchema.safeParse({
      application_ids: validSelectedIds,
      status: bulkTargetStatus,
      recruiter_notes: trimmedNotes ? trimmedNotes : null,
    });

    if (!parsed.success) {
      toast.error(
        "Select between 1 and 50 candidates and a valid status before updating.",
      );
      setConfirmBulkOpen(false);
      return;
    }

    try {
      const res = await bulkStatusMutation.mutateAsync(parsed.data);
      setConfirmBulkOpen(false);
      setSelectedIds(new Set());
      setBulkNotes("");
      toast.success(
        `Updated ${res?.updated_count ?? parsed.data.application_ids.length} application(s) to ${APPLICATION_STATUS_META[bulkTargetStatus]?.label || bulkTargetStatus}.`,
      );
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Bulk status update failed.",
      );
    }
  }

  async function handleExportCsv() {
    if (!jobId || isExporting) return;
    setIsExporting(true);
    try {
      await exportJobApplicationsCsv(jobId);
      toast.success("Applicant ranking CSV exported.");
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to export CSV.",
      );
    } finally {
      setIsExporting(false);
    }
  }

  const jobTitle = jobQuery.data?.title || "Job Applicant Pipeline";

  return (
    <div className="space-y-6">
      <PageHeader
        title={jobTitle}
        description={
          jobQuery.data
            ? `${jobQuery.data.company_name} • Review applicants, rank candidates, compare top picks, update statuses, and export rankings.`
            : "Review job applicants and perform backend-backed ATS operations."
        }
        actions={
          <div className="flex flex-wrap gap-2">
            {jobId && (
              <Link
                to={`/app/recruiter/jobs/${encodeURIComponent(jobId)}/edit`}
              >
                <Button variant="secondary" size="sm">
                  <Edit3 className="h-4 w-4" aria-hidden="true" />
                  Edit Job
                </Button>
              </Link>
            )}
            <Link to="/app/recruiter/jobs">
              <Button variant="secondary" size="sm">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Recruiter Jobs
              </Button>
            </Link>
          </div>
        }
      />

      {applicantsQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : applicantsQuery.isError ? (
        <ErrorState
          error={applicantsQuery.error}
          onRetry={applicantsQuery.refetch}
        />
      ) : applicants.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No applications received yet"
          description="Candidates who apply to this job listing will appear here for ATS scoring, ranking, and review."
        />
      ) : (
        <div className="space-y-5">
          {/* ATS Toolbar */}
          <Card className="p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Filter applicants by status"
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="">All statuses ({applicants.length})</option>
                  {APPLICATION_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {APPLICATION_STATUS_META[st]?.label || st}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Sort applicants"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="score_desc">Sort: Highest AI Score</option>
                  <option value="rank_asc">Sort: Backend Rank</option>
                  <option value="newest">Sort: Newest Applied</option>
                </select>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  isLoading={rankAllMutation.isPending}
                  disabled={rankAllMutation.isPending}
                  onClick={handleRankAll}
                >
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {rankAllMutation.isPending
                      ? "Ranking..."
                      : "Rank All Candidates"}
                  </span>
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  isLoading={compareMutation.isPending}
                  disabled={
                    compareMutation.isPending ||
                    validSelectedIds.length < 2 ||
                    validSelectedIds.length > 5
                  }
                  onClick={handleCompareSelected}
                >
                  <GitCompare className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Compare Selected ({validSelectedIds.length}/2–5)
                  </span>
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  isLoading={isExporting}
                  disabled={isExporting}
                  onClick={handleExportCsv}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{isExporting ? "Exporting..." : "Export CSV"}</span>
                </Button>
              </div>
            </div>

            {/* Bulk Status Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <p className="text-xs text-slate-600">
                <span className="font-semibold text-slate-900">
                  {validSelectedIds.length}
                </span>{" "}
                selected (up to 50 for bulk status update, 2–5 for candidate
                comparison)
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Bulk target status"
                  value={bulkTargetStatus}
                  onChange={(event) => setBulkTargetStatus(event.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                >
                  {APPLICATION_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      Set to: {APPLICATION_STATUS_META[st]?.label || st}
                    </option>
                  ))}
                </select>

                <Button
                  type="button"
                  size="sm"
                  disabled={
                    validSelectedIds.length === 0 ||
                    validSelectedIds.length > 50 ||
                    bulkStatusMutation.isPending
                  }
                  onClick={() => setConfirmBulkOpen(true)}
                >
                  Bulk Update ({validSelectedIds.length})
                </Button>
              </div>
            </div>
          </Card>

          <CandidateComparisonPanel
            comparisonData={comparisonData}
            onClose={() => setComparisonData(null)}
          />

          {visibleApplicants.length === 0 ? (
            <EmptyState
              icon={Users}
              title="No applicants match this status filter"
              description="Clear the status filter to view all submitted applications for this job."
              actionLabel="Show all applicants"
              onAction={() => setStatusFilter("")}
            />
          ) : (
            <ApplicantPipelineTable
              jobId={jobId}
              applicants={visibleApplicants}
              selectedIds={selectedIds}
              onToggleSelect={handleToggleSelect}
              onToggleSelectAll={handleToggleSelectAll}
            />
          )}
        </div>
      )}

      <ConfirmDialog
        isOpen={confirmBulkOpen}
        title="Confirm Bulk Status Update"
        description={`Update ${validSelectedIds.length} selected application(s) to "${APPLICATION_STATUS_META[bulkTargetStatus]?.label || bulkTargetStatus}"? Each candidate will receive a status-change notification.`}
        confirmLabel={`Update ${validSelectedIds.length} Application(s)`}
        isLoading={bulkStatusMutation.isPending}
        onConfirm={handleConfirmBulkUpdate}
        onCancel={() => setConfirmBulkOpen(false)}
      >
        <div>
          <label
            htmlFor="bulk_recruiter_notes"
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Optional recruiter notes (applied to all selected)
          </label>
          <textarea
            id="bulk_recruiter_notes"
            rows={3}
            maxLength={5000}
            value={bulkNotes}
            onChange={(event) => setBulkNotes(event.target.value)}
            placeholder="Optional note..."
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </ConfirmDialog>
    </div>
  );
}
