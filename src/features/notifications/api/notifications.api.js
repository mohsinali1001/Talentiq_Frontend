import { api } from "../../../lib/api/client";

/**
 * Fetch notifications and unread count for the authenticated user.
 * GET /notifications -> { items, unread_count }
 */
export async function getNotifications() {
  const response = await api.get("/notifications");
  return response.data || { items: [], unread_count: 0 };
}

/**
 * Mark a single notification as read.
 * PATCH /notifications/{notification_id}/read
 * @param {string} notificationId
 */
export async function markNotificationRead(notificationId) {
  const response = await api.patch(
    `/notifications/${encodeURIComponent(notificationId)}/read`,
  );
  return response.data;
}

/**
 * Mark all notifications as read for the authenticated user.
 * POST /notifications/read-all
 */
export async function markAllNotificationsRead() {
  const response = await api.post("/notifications/read-all");
  return response.data;
}
