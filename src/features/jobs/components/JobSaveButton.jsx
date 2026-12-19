import { Bookmark, BookmarkCheck } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import { normalizeApiError } from "../../../lib/api/errors";
import { useSaveJobMutation, useUnsaveJobMutation } from "../hooks/useJobs";

export default function JobSaveButton({
  jobId,
  isSaved = false,
  size = "sm",
  variant = "secondary",
  className = "",
  onRequireAuth,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { isAuthenticated, role } = useAuth();

  const saveMutation = useSaveJobMutation();
  const unsaveMutation = useUnsaveJobMutation();

  const canUseSavedJobs = role === "student" || role === "admin";
  const busy = saveMutation.isPending || unsaveMutation.isPending;

  async function handleClick() {
    if (!jobId || busy) return;

    if (!isAuthenticated) {
      if (onRequireAuth) {
        onRequireAuth();
      } else {
        toast.info("Sign in with a student account to save jobs.");
        navigate("/login", { state: { from: location } });
      }
      return;
    }

    if (!canUseSavedJobs) {
      toast.info("Saving jobs is available only to student and admin accounts.");
      return;
    }

    try {
      if (isSaved) {
        await unsaveMutation.mutateAsync(jobId);
        toast.success("Job removed from saved jobs.");
      } else {
        await saveMutation.mutateAsync(jobId);
        toast.success("Job saved to your list.");
      }
    } catch (err) {
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to update saved job.";
      toast.error(message);
    }
  }

  return (
    <Button
      type="button"
      size={size}
      variant={isSaved ? "secondary" : variant}
      disabled={busy || (isAuthenticated && !canUseSavedJobs)}
      isLoading={busy}
      onClick={handleClick}
      aria-pressed={isSaved}
      title={
        isAuthenticated && !canUseSavedJobs
          ? "Only student and admin accounts can save jobs"
          : undefined
      }
      className={
        isSaved
          ? `border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 ${className}`
          : className
      }
    >
      {!busy &&
        (isSaved ? (
          <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Bookmark className="h-4 w-4" aria-hidden="true" />
        ))}
      <span>{busy ? (isSaved ? "Removing..." : "Saving...") : isSaved ? "Saved" : "Save"}</span>
    </Button>
  );
}
