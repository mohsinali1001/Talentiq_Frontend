import { api } from "../../../lib/api/client";

/**
 * Start a mock interview session for the authenticated student/admin.
 * POST /interviews/start
 * @param {{ target_role: string, skills?: string[], num_questions?: number, difficulty?: string }} payload
 */
export async function startInterview(payload) {
  const response = await api.post("/interviews/start", payload);
  return response.data;
}

/**
 * Submit an answer for one question in an active mock interview session.
 * POST /interviews/{session_id}/answer
 * @param {string} sessionId
 * @param {{ question_id: number, answer_text: string }} payload
 */
export async function submitInterviewAnswer(sessionId, payload) {
  const response = await api.post(
    `/interviews/${encodeURIComponent(sessionId)}/answer`,
    payload,
  );
  return response.data;
}

/**
 * Fetch the authenticated user's mock interview history.
 * GET /interviews/history/me
 */
export async function getMyInterviewHistory() {
  const response = await api.get("/interviews/history/me");
  return Array.isArray(response.data) ? response.data : [];
}

/**
 * Fetch full details and evaluated answers for a single interview session.
 * GET /interviews/{session_id}
 * @param {string} sessionId
 */
export async function getInterviewDetail(sessionId) {
  const response = await api.get(`/interviews/${encodeURIComponent(sessionId)}`);
  return response.data;
}
