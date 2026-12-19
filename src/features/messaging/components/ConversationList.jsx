import { MessageSquare } from "lucide-react";
import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";
import { getCounterpartRoleLabel } from "../schemas/messaging.schema";

export default function ConversationList({
  conversations = [],
  activeConvId = "",
  currentUserId = "",
  jobsById = new Map(),
  onSelect,
}) {
  return (
    <div className="space-y-2">
      {conversations.map((conv) => {
        const isActive = conv.id === activeConvId;
        const job = jobsById.get(conv.job_id) || null;
        const counterpartLabel = getCounterpartRoleLabel(conv, currentUserId);

        return (
          <button
            key={conv.id}
            type="button"
            onClick={() => onSelect(conv.id)}
            className={`w-full rounded-xl border p-3.5 text-left transition ${
              isActive
                ? "border-blue-600 bg-blue-50/70 ring-1 ring-blue-600"
                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {job?.title || `Job ${conv.job_id?.slice(0, 8)}…`}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  {job?.company_name
                    ? `${job.company_name} • ${counterpartLabel}`
                    : counterpartLabel}
                </p>
              </div>
              <MessageSquare
                className={`h-4 w-4 shrink-0 ${
                  isActive ? "text-blue-600" : "text-slate-400"
                }`}
                aria-hidden="true"
              />
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-500">
              <span className="font-mono">
                App: {conv.application_id?.slice(0, 8)}…
              </span>
              {conv.created_at && <span>{formatDateTime(conv.created_at)}</span>}
            </div>
          </button>
        );
      })}

      {conversations.length === 0 && (
        <Card className="p-5 text-center text-xs text-slate-500">
          No conversations found.
        </Card>
      )}
    </div>
  );
}
