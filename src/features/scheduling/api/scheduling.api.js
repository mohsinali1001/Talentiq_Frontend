import { api } from "../../../lib/api/client";

/**
 * Run the backend CSP backtracking interview scheduler.
 * POST /scheduler/solve
 * @param {object} payload
 */
export async function solveInterviewSchedule(payload) {
  const response = await api.post("/scheduler/solve", payload);
  return response.data;
}

/**
 * Save a reviewed CSP interview schedule.
 * POST /scheduler/schedules
 * @param {{ title: string, job_id: string | null, assignments: object[] }} payload
 */
export async function saveInterviewSchedule(payload) {
  const response = await api.post("/scheduler/schedules", payload);
  return response.data;
}

/**
 * Fetch saved schedules created by the authenticated user.
 * GET /scheduler/schedules
 */
export async function getSavedSchedules() {
  const response = await api.get("/scheduler/schedules");
  return Array.isArray(response.data) ? response.data : [];
}
