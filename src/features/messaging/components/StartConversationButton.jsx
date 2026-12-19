import { MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import { normalizeApiError } from "../../../lib/api/errors";
import { useStartConversationMutation } from "../hooks/useMessaging";
import { startConversationSchema } from "../schemas/messaging.schema";

export default function StartConversationButton({
  applicationId,
  label = "Message",
  variant = "secondary",
  size = "sm",
}) {
  const navigate = useNavigate();
  const toast = useToast();
  const startMutation = useStartConversationMutation();

  async function handleStart() {
    if (startMutation.isPending) return;

    const parsed = startConversationSchema.safeParse({
      application_id: applicationId,
    });
    if (!parsed.success) {
      toast.error(
        parsed.error.issues[0]?.message || "Invalid application identifier.",
      );
      return;
    }

    try {
      const conv = await startMutation.mutateAsync(parsed.data);
      if (!conv?.id) {
        toast.error("Conversation was not returned by the server.");
        return;
      }
      navigate(`/app/messages/${encodeURIComponent(conv.id)}`);
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to open conversation.",
      );
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      isLoading={startMutation.isPending}
      disabled={startMutation.isPending || !applicationId}
      onClick={handleStart}
    >
      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{startMutation.isPending ? "Opening..." : label}</span>
    </Button>
  );
}
