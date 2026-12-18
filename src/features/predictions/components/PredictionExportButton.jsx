import { Download } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import { useExportPredictionsMutation } from "../hooks/usePredictions";

export default function PredictionExportButton({ disabled = false }) {
  const toast = useToast();
  const exportMutation = useExportPredictionsMutation();

  async function handleExport() {
    try {
      await exportMutation.mutateAsync();
      toast.success(
        "CSV export started",
        "Your prediction history CSV download has started.",
      );
    } catch (error) {
      toast.error(
        "Export failed",
        error?.normalized?.message ||
          error?.message ||
          "Unable to export predictions CSV.",
      );
    }
  }

  return (
    <Button
      type="button"
      variant="secondary"
      disabled={disabled}
      isLoading={exportMutation.isPending}
      onClick={handleExport}
      title="Downloads all saved prediction records for your account"
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      {exportMutation.isPending ? "Exporting..." : "Export CSV"}
    </Button>
  );
}
