import { useState } from "react";
import { Info, RefreshCw, RotateCcw } from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import CoachComposer from "../components/CoachComposer";
import CoachMessageList from "../components/CoachMessageList";
import { useCoachChatMutation } from "../hooks/useCoach";
import { coachChatSchema } from "../schemas/coach.schema";

const JOB_CONTEXT_ROLES = new Set([
  "recruiter",
  "placement_officer",
  "hr_demo",
  "admin",
]);

const MAX_HISTORY_TURNS = 8;
const MAX_HISTORY_TEXT_LENGTH = 2000;

function buildHistory(messages) {
  return messages
    .filter((item) => item.text && item.text.trim())
    .slice(-MAX_HISTORY_TURNS)
    .map((item) => ({
      role: item.sender === "user" ? "user" : "assistant",
      text: item.text.slice(0, MAX_HISTORY_TEXT_LENGTH),
    }));
}

export default function CoachChatPage() {
  const { role } = useAuth();
  const chatMutation = useCoachChatMutation();

  const [messages, setMessages] = useState([]);
  const [draftMessage, setDraftMessage] = useState("");
  const [jobId, setJobId] = useState("");
  const [validationError, setValidationError] = useState("");
  const [requestError, setRequestError] = useState("");
  const [lastFailedPayload, setLastFailedPayload] = useState(null);

  const showJobIdField = Boolean(role && JOB_CONTEXT_ROLES.has(role));

  async function submitTurn(payload, { isRetry = false } = {}) {
    setValidationError("");
    setRequestError("");

    const userText = payload.message;

    try {
      const data = await chatMutation.mutateAsync(payload);

      setMessages((current) => [
        ...current,
        {
          id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: "user",
          text: userText,
          timestamp: new Date().toISOString(),
        },
        {
          id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: "assistant",
          text: data?.reply || "",
          timestamp: new Date().toISOString(),
        },
      ]);

      if (!isRetry) {
        setDraftMessage("");
      } else if (draftMessage === userText) {
        setDraftMessage("");
      }
      setLastFailedPayload(null);
    } catch (error) {
      setLastFailedPayload(payload);
      setRequestError(
        error?.normalized?.message ||
        error?.message ||
        "Unable to reach the AI Career Coach. Your message has been preserved.",
      );
    }
  }

  function handleSend() {
    const parsed = coachChatSchema.safeParse({
      message: draftMessage,
      job_id: jobId,
    });

    if (!parsed.success) {
      setValidationError(
        parsed.error.issues[0]?.message || "Invalid message.",
      );
      return;
    }

    const payload = {
      message: parsed.data.message,
      history: buildHistory(messages),
    };
    if (showJobIdField && parsed.data.job_id) {
      payload.job_id = parsed.data.job_id;
    }

    submitTurn(payload);
  }

  function handleRetry() {
    if (!lastFailedPayload || chatMutation.isPending) return;
    submitTurn(lastFailedPayload, { isRetry: true });
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="AI Career Coach"
        description="Ask for guidance on skill gaps, resume ATS alignment, and career preparation."
        actions={
          messages.length > 0 ? (
            <Button
              type="button"
              variant="secondary"
              disabled={chatMutation.isPending}
              onClick={() => {
                setMessages([]);
                setRequestError("");
                setLastFailedPayload(null);
              }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Clear session
            </Button>
          ) : null
        }
      />

      <div className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs leading-5 text-blue-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
        <p>
          AI-generated guidance may contain inaccuracies. Review important
          career decisions independently.
        </p>
      </div>

      {requestError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <span>{requestError}</span>
          {lastFailedPayload && (
            <Button
              type="button"
              size="sm"
              variant="secondary"
              disabled={chatMutation.isPending}
              onClick={handleRetry}
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry
            </Button>
          )}
        </div>
      )}

      <Card className="flex h-[560px] flex-col overflow-hidden bg-slate-50/50">
        <CoachMessageList
          messages={messages}
          isPending={chatMutation.isPending}
          onSelectTopicPrompt={(promptText) => {
            setDraftMessage(promptText);
            setValidationError("");
          }}
        />

        <CoachComposer
          message={draftMessage}
          jobId={jobId}
          showJobIdField={showJobIdField}
          validationError={validationError}
          isPending={chatMutation.isPending}
          onChangeMessage={(val) => {
            setDraftMessage(val);
            setValidationError("");
          }}
          onChangeJobId={setJobId}
          onSubmit={handleSend}
        />
      </Card>
    </div>
  );
}
