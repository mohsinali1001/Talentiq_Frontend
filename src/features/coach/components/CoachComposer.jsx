import { Send } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function CoachComposer({
  message,
  jobId,
  showJobIdField = false,
  validationError,
  isPending,
  onChangeMessage,
  onChangeJobId,
  onSubmit,
}) {
  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!isPending && message.trim().length > 0) {
        onSubmit();
      }
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="border-t border-slate-200 bg-white p-4"
    >
      {showJobIdField && (
        <div className="mb-3">
          <label
            htmlFor="coach-job-id"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Optional Job ID (recruiter/officer applicant summary context)
          </label>
          <input
            id="coach-job-id"
            type="text"
            value={jobId}
            disabled={isPending}
            onChange={(event) => onChangeJobId(event.target.value)}
            placeholder="Leave blank for general coaching"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="coach-message-input" className="sr-only">
            Message the Career Coach
          </label>
          <textarea
            id="coach-message-input"
            rows={2}
            maxLength={2000}
            value={message}
            disabled={isPending}
            onKeyDown={handleKeyDown}
            onChange={(event) => onChangeMessage(event.target.value)}
            placeholder="Ask about skill gaps, resume ATS score, or interview prep... (Enter to send, Shift+Enter for new line)"
            className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <Button
          type="submit"
          isLoading={isPending}
          disabled={!message.trim() || isPending}
          className="shrink-0"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{isPending ? "Sending..." : "Send"}</span>
        </Button>
      </div>

      <div className="mt-1.5 flex items-center justify-between gap-2 text-xs">
        {validationError ? (
          <p role="alert" className="font-medium text-red-600">
            {validationError}
          </p>
        ) : (
          <span className="text-slate-400">
            2 to 2,000 characters · Session-only view
          </span>
        )}
        <span className="text-slate-400">{message.length}/2000</span>
      </div>
    </form>
  );
}
