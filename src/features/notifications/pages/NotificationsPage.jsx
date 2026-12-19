import { Bell, CheckCheck, RefreshCw } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { normalizeApiError } from "../../../lib/api/errors";
import { formatDateTime } from "../../../lib/utils/formatters";
import {
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
  useNotificationsQuery,
} from "../hooks/useNotifications";

export default function NotificationsPage() {
  const toast = useToast();
  const notificationsQuery = useNotificationsQuery();
  const markOneMutation = useMarkNotificationReadMutation();
  const markAllMutation = useMarkAllNotificationsReadMutation();

  const items = Array.isArray(notificationsQuery.data?.items)
    ? notificationsQuery.data.items
    : [];
  const unreadCount =
    typeof notificationsQuery.data?.unread_count === "number"
      ? notificationsQuery.data.unread_count
      : 0;

  async function handleMarkOne(id) {
    try {
      await markOneMutation.mutateAsync(id);
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to mark notification as read.",
      );
    }
  }

  async function handleMarkAll() {
    try {
      await markAllMutation.mutateAsync();
      toast.success("All notifications marked as read.");
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to mark all notifications as read.",
      );
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description={`Stay updated on job applications, status transitions, and university verification decisions (${unreadCount} unread).`}
        actions={
          <div className="flex flex-wrap gap-2">
            {unreadCount > 0 && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                isLoading={markAllMutation.isPending}
                disabled={markAllMutation.isPending}
                onClick={handleMarkAll}
              >
                <CheckCheck className="h-4 w-4" aria-hidden="true" />
                Mark all read
              </Button>
            )}
            <Button
              type="button"
              variant="secondary"
              size="sm"
              isLoading={notificationsQuery.isFetching}
              onClick={() => notificationsQuery.refetch()}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Refresh
            </Button>
          </div>
        }
      />

      {notificationsQuery.isLoading ? (
        <FormCardSkeleton rows={4} />
      ) : notificationsQuery.isError ? (
        <ErrorState
          error={notificationsQuery.error}
          onRetry={notificationsQuery.refetch}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications yet"
          description="Notifications from applications, status changes, and verification reviews will appear here."
        />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card
              key={item.id}
              className={`p-4 sm:p-5 ${
                item.is_read
                  ? "border-slate-200 bg-white"
                  : "border-blue-200 bg-blue-50/40"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h2>
                    {item.category && (
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium capitalize text-slate-600">
                        {item.category.replace(/_/g, " ")}
                      </span>
                    )}
                    {!item.is_read && (
                      <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                        Unread
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-700">{item.message}</p>
                  {item.created_at && (
                    <p className="text-xs text-slate-400">
                      {formatDateTime(item.created_at)}
                    </p>
                  )}
                </div>

                {!item.is_read && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={markOneMutation.isPending}
                    onClick={() => handleMarkOne(item.id)}
                  >
                    Mark read
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
