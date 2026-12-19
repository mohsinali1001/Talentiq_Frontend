import { api } from "../../../lib/api/client";

/**
 * Get or create a conversation linked to a job application.
 * POST /messaging/conversations
 * @param {{ application_id: string }} payload
 */
export async function startOrGetConversation(payload) {
  const response = await api.post("/messaging/conversations", payload);
  return response.data;
}

/**
 * List conversations where the authenticated user is a participant.
 * GET /messaging/conversations
 */
export async function getConversations() {
  const response = await api.get("/messaging/conversations");
  return Array.isArray(response.data) ? response.data : [];
}

/**
 * Fetch messages in a conversation (participant only).
 * GET /messaging/conversations/{conv_id}/messages
 * @param {string} convId
 */
export async function getConversationMessages(convId) {
  const response = await api.get(
    `/messaging/conversations/${encodeURIComponent(convId)}/messages`,
  );
  return Array.isArray(response.data) ? response.data : [];
}

/**
 * Send a message inside a conversation.
 * POST /messaging/conversations/{conv_id}/messages
 * @param {string} convId
 * @param {{ body: string }} payload
 */
export async function sendMessage(convId, payload) {
  const response = await api.post(
    `/messaging/conversations/${encodeURIComponent(convId)}/messages`,
    payload,
  );
  return response.data;
}

/**
 * Mark unread incoming messages in a conversation as read.
 * POST /messaging/conversations/{conv_id}/read
 * @param {string} convId
 */
export async function markConversationRead(convId) {
  const response = await api.post(
    `/messaging/conversations/${encodeURIComponent(convId)}/read`,
  );
  return response.data;
}

/**
 * Fetch unread incoming message count.
 * GET /messaging/unread-count
 */
export async function getUnreadMessageCount() {
  const response = await api.get("/messaging/unread-count");
  return typeof response.data?.unread_count === "number"
    ? response.data.unread_count
    : 0;
}
