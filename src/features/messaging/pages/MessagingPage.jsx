import { useMemo } from "react";
import { MessageSquare, RefreshCw } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { useJobsQuery } from "../../jobs/hooks/useJobs";
import ConversationList from "../components/ConversationList";
import MessageThread from "../components/MessageThread";
import {
  useConversationsQuery,
  useMarkConversationReadMutation,
  useUnreadMessageCountQuery,
} from "../hooks/useMessaging";

export default function MessagingPage() {
  const { convId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const conversationsQuery = useConversationsQuery();
  const unreadQuery = useUnreadMessageCountQuery();
  const jobsQuery = useJobsQuery({}, { staleTime: 60_000 });
  const markReadMutation = useMarkConversationReadMutation();

  const conversations = useMemo(
    () => (Array.isArray(conversationsQuery.data) ? conversationsQuery.data : []),
    [conversationsQuery.data],
  );

  const activeConvId = convId || conversations[0]?.id || "";
  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConvId) || null,
    [conversations, activeConvId],
  );

  const jobsById = useMemo(() => {
    const map = new Map();
    const list = Array.isArray(jobsQuery.data) ? jobsQuery.data : [];
    for (const job of list) {
      if (job?.id) map.set(job.id, job);
    }
    return map;
  }, [jobsQuery.data]);

  function handleSelectConversation(selectedId) {
    navigate(`/app/messages/${encodeURIComponent(selectedId)}`);
    markReadMutation.mutate(selectedId);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Messages"
        description={
          typeof unreadQuery.data === "number"
            ? `Application conversations between candidates and recruiters (${unreadQuery.data} unread).`
            : "Application conversations between candidates and recruiters."
        }
        actions={
          <Button
            type="button"
            variant="secondary"
            size="sm"
            isLoading={conversationsQuery.isFetching}
            onClick={() => {
              conversationsQuery.refetch();
              unreadQuery.refetch();
            }}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Refresh Inbox
          </Button>
        }
      />

      {conversationsQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : conversationsQuery.isError ? (
        <ErrorState
          error={conversationsQuery.error}
          onRetry={conversationsQuery.refetch}
        />
      ) : conversations.length === 0 && !convId ? (
        <EmptyState
          icon={MessageSquare}
          title="No conversations yet"
          description="Conversations are created from a job application. Students can message recruiters from My Applications, and recruiters can message candidates from an application's review page."
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Conversations ({conversations.length})
            </h2>
            <ConversationList
              conversations={conversations}
              activeConvId={activeConvId}
              currentUserId={user?.id || ""}
              jobsById={jobsById}
              onSelect={handleSelectConversation}
            />
          </div>

          <div className="lg:col-span-2">
            {activeConvId ? (
              <MessageThread
                convId={activeConvId}
                conversation={activeConversation}
                currentUserId={user?.id || ""}
              />
            ) : (
              <Card className="p-8 text-center text-sm text-slate-500">
                Select a conversation to inspect messages.
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
