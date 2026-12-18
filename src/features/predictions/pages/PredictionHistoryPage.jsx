import { useMemo, useState } from "react";
import { History } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import PageHeader from "../../../components/shared/PageHeader";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import ModelMetadataCard from "../components/ModelMetadataCard";
import PredictionDeleteDialog from "../components/PredictionDeleteDialog";
import PredictionExportButton from "../components/PredictionExportButton";
import PredictionHistoryFilters from "../components/PredictionHistoryFilters";
import PredictionHistoryTable from "../components/PredictionHistoryTable";
import {
  useDeletePredictionMutation,
  usePredictionsQuery,
} from "../hooks/usePredictions";
import { predictionHistoryFilterSchema } from "../schemas/predictions.schema";

const DEFAULT_FILTERS = {
  type: "",
  from: "",
  to: "",
  page: 1,
  page_size: 10,
};

export default function PredictionHistoryPage() {
  const toast = useToast();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [pendingDelete, setPendingDelete] = useState(null);

  const filterValidation = useMemo(
    () =>
      predictionHistoryFilterSchema.safeParse({
        type: filters.type,
        from: filters.from,
        to: filters.to,
      }),
    [filters.type, filters.from, filters.to],
  );

  const dateError = filterValidation.success
    ? ""
    : filterValidation.error.issues[0]?.message || "Invalid date range.";

  const predictionsQuery = usePredictionsQuery(filters, {
    enabled: filterValidation.success,
  });
  const deleteMutation = useDeletePredictionMutation();

  const items = predictionsQuery.data?.items || [];
  const meta = predictionsQuery.data?.meta || {
    page: filters.page,
    page_size: filters.page_size,
    total: 0,
  };

  const hasActiveFilters = Boolean(filters.type || filters.from || filters.to);

  function handleChangeFilter(key, value) {
    setFilters((current) => ({
      ...current,
      [key]: value,
      page: 1,
    }));
  }

  function handleResetFilters() {
    setFilters((current) => ({
      ...DEFAULT_FILTERS,
      page_size: current.page_size,
    }));
  }

  function handlePageChange(nextPage) {
    setFilters((current) => ({
      ...current,
      page: Math.max(1, nextPage),
    }));
  }

  async function handleConfirmDelete() {
    if (!pendingDelete) return;

    try {
      await deleteMutation.mutateAsync(pendingDelete.id);
      toast.success(
        "Prediction deleted",
        "The prediction record has been removed from your history.",
      );
      setPendingDelete(null);
    } catch (error) {
      toast.error(
        "Delete failed",
        error?.normalized?.message ||
          error?.message ||
          "Unable to delete this prediction record.",
      );
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Prediction History"
        description="Inspect, filter, and manage your saved prediction runs. CSV export downloads all saved records for your account."
        actions={<PredictionExportButton />}
      />

      <PredictionHistoryFilters
        filters={filters}
        dateError={dateError}
        onChangeFilter={handleChangeFilter}
        onReset={handleResetFilters}
      />

      {!filterValidation.success ? (
        <div
          role="alert"
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          {dateError}
        </div>
      ) : predictionsQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : predictionsQuery.isError ? (
        <ErrorState
          error={predictionsQuery.error}
          onRetry={predictionsQuery.refetch}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={History}
          title={
            hasActiveFilters
              ? "No predictions match your filters"
              : "No prediction history found"
          }
          description={
            hasActiveFilters
              ? "Try clearing or widening your type or date filters."
              : "Your prediction history appears here when you run predictions with history saving consent enabled."
          }
          actionLabel={hasActiveFilters ? "Clear filters" : undefined}
          onAction={hasActiveFilters ? handleResetFilters : undefined}
        />
      ) : (
        <PredictionHistoryTable
          items={items}
          meta={meta}
          isDeleting={deleteMutation.isPending}
          onRequestDelete={setPendingDelete}
          onPageChange={handlePageChange}
        />
      )}

      <ModelMetadataCard />

      <PredictionDeleteDialog
        prediction={pendingDelete}
        isDeleting={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
