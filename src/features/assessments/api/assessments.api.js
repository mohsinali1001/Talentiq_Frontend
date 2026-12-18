import { api } from "../../../lib/api/client";

export async function getAssessmentTopics() {
  const response = await api.get("/assessments/topics");
  return Array.isArray(response.data) ? response.data : [];
}

export async function startQuiz(payload) {
  const response = await api.post("/assessments/start", payload);
  return response.data;
}

export async function submitQuiz(payload) {
  const response = await api.post("/assessments/submit", payload);
  return response.data;
}

export async function getMyBadges() {
  const response = await api.get("/assessments/my-badges");
  return response.data;
}
