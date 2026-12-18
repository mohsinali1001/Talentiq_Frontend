import ConfirmDialog from "../../../components/shared/ConfirmDialog";

export default function PredictionDeleteDialog({
  prediction,
  isDeleting,
  onConfirm,
  onCancel,
}) {
  return (
    <ConfirmDialog
      isOpen={Boolean(prediction)}
      title="Delete prediction record?"
      description="This permanently removes the selected prediction record from your history. This action cannot be undone."
      confirmLabel="Delete prediction"
      confirmVariant="danger"
      isLoading={isDeleting}
      onConfirm={onConfirm}
      onCancel={onCancel}
    >
      {prediction && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
          <p>
            <span className="font-semibold">Type:</span>{" "}
            <span className="capitalize">{prediction.prediction_type}</span>
          </p>
          <p className="mt-1">
            <span className="font-semibold">Label:</span>{" "}
            {prediction.predicted_label}
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-500">
            ID: {prediction.id}
          </p>
        </div>
      )}
    </ConfirmDialog>
  );
}
