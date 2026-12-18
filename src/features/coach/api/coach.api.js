import { api } from "../../../lib/api/client";

export async function improveResumeBullet(payload) {
  const response = await api.post("/coach/improve-bullet", payload);
  return response.data;
}

export async function sendCoachMessage(payload) {
  const response = await api.post("/coach/chat", payload);
  return response.data;
}
