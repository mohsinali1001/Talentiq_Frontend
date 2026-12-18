import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import { useToast } from "../../../app/providers/toastContext";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import PredictionDeleteDialog from "../components/PredictionDeleteDialog";
import PredictionDetailView from "../components/PredictionDetailView";
import {
  useDeletePredictionMutation,
  usePredictionDetailQuery,
} from "../hooks/usePredictions";

export default function PredictionDetailPage() {
  const { predictionId } = useParams();
  const navigate = useNavigate();
  const { profile } = useAuth();
  const toast = useToast();

  const detailQuery = usePredictionDetailQuery(predictionId);
  const deleteMutation = useDeletePredictionMutation();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const prediction = detailQuery.data;
  const isOwner = Boolean(
    prediction && profile?.id && prediction.user_id === profile.id,
  );

  async function handleConfirmDelete() {
    if (!prediction) return;

    try {
      await deleteMutation.mutateAsync(prediction.id);
      toast.success(
        "Prediction deleted",
        "The prediction record has been removed from your history.",
      );
      setConfirmOpen(false);
      navigate("/app/predictions/history", { replace: true });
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
        title="Prediction Detail"
        description="Inspect the full output, contributing factors, warnings, and submitted input snapshot for this prediction."
        actions={
          <Link to="/app/predictions/history">
            <Button variant="secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to history
            </Button>
          </Link>
        }
      />

      {detailQuery.isLoading ? (
        <FormCardSkeleton rows={6} />
      ) : detailQuery.isError ? (
        <ErrorState
          error={detailQuery.error}
          onRetry={detailQuery.refetch}
          action={
            <Link to="/app/predictions/history">
              <Button variant="primary">Return to history</Button>
            </Link>
          }
        />
      ) : (
        <PredictionDetailView
          prediction={prediction}
          canDelete={isOwner}
          isDeleting={deleteMutation.isPending}
          onRequestDelete={() => setConfirmOpen(true)}
        />
      )}

      <PredictionDeleteDialog
        prediction={confirmOpen ? prediction : null}
        isDeleting={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
