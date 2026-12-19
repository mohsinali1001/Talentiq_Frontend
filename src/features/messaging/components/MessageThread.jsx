import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCheck, RefreshCw, Send } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { normalizeApiError } from "../../../lib/api/errors";
import { formatDateTime } from "../../../lib/utils/formatters";
import {
  useConversationMessagesQuery,
  useMarkConversationReadMutation,
  useSendMessageMutation,
} from "../hooks/useMessaging";
import {
  sendMessageFormSchema,
  toSendMessagePayload,
} from "../schemas/messaging.schema";

export default function MessageThread({ convId, conversation, currentUserId }) {
  const toast = useToast();
  const messagesQuery = useConversationMessagesQuery(convId);
  const sendMutation = useSendMessageMutation(convId);
  const markReadMutation = useMarkConversationReadMutation();
  const [sendError, setSendError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(sendMessageFormSchema),
    defaultValues: { body: "" },
  });

  const bodyValue = useWatch({ control, name: "body" }) ?? "";
  const messages = Array.isArray(messagesQuery.data) ? messagesQuery.data : [];
  const hasUnreadIncoming = messages.some(
    (msg) => msg.recipient_id === currentUserId && !msg.is_read,
  );
  const busy = isSubmitting || sendMutation.isPending;

  async function onSubmit(values) {
    if (!convId) return;
    setSendError("");
    try {
      const payload = toSendMessagePayload(values);
      await sendMutation.mutateAsync(payload);
      reset({ body: "" });
    } catch (err) {
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to send message.";
      setSendError(message);
      toast.error(message);
    }
  }

  async function handleMarkRead() {
    if (!convId || markReadMutation.isPending) return;
    try {
      await markReadMutation.mutateAsync(convId);
      toast.success("Conversation marked as read.");
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to mark conversation read.",
      );
    }
  }

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Conversation Thread
          </h2>
          {conversation?.application_id && (
            <p className="mt-0.5 font-mono text-[11px] text-slate-500">
              Application ID: {conversation.application_id}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {hasUnreadIncoming && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              isLoading={markReadMutation.isPending}
              disabled={markReadMutation.isPending}
              onClick={handleMarkRead}
            >
              <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mark Read</span>
            </Button>
          )}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            isLoading={messagesQuery.isFetching}
            disabled={messagesQuery.isFetching}
            onClick={() => messagesQuery.refetch()}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Refresh</span>
          </Button>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-5 max-h-[28rem]">
        {messagesQuery.isLoading ? (
          <FormCardSkeleton rows={4} />
        ) : messagesQuery.isError ? (
          <ErrorState
            error={messagesQuery.error}
            onRetry={messagesQuery.refetch}
          />
        ) : messages.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No messages in this conversation yet. Send the first message below.
          </p>
        ) : (
          messages.map((msg) => {
            const isMine = msg.sender_id === currentUserId;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-6 ${
                    isMine
                      ? "bg-blue-600 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.body}</p>
                </div>
                <span className="mt-1 text-[11px] text-slate-400">
                  {isMine ? "You" : "Counterpart"}
                  {msg.created_at ? ` • ${formatDateTime(msg.created_at)}` : ""}
                </span>
              </div>
            );
          })
        )}
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border-t border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
        noValidate
      >
        {sendError && (
          <p role="alert" className="text-xs font-medium text-red-600">
            {sendError}
          </p>
        )}
        {errors.body?.message && (
          <p role="alert" className="text-xs font-medium text-red-600">
            {errors.body.message}
          </p>
        )}

        <textarea
          rows={3}
          maxLength={4000}
          disabled={busy}
          aria-label="Message text"
          placeholder="Write a message..."
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-50"
          {...register("body")}
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-slate-500">
            {bodyValue.length.toLocaleString()} / 4,000 characters (request-based
            refresh; no WebSocket live stream)
          </span>
          <Button type="submit" size="sm" isLoading={busy} disabled={busy}>
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{busy ? "Sending..." : "Send"}</span>
          </Button>
        </div>
      </form>
    </Card>
  );
}
