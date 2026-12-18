import { api } from "../../../lib/api/client";

export async function getCareerReadiness() {
  const response = await api.get("/analytics/readiness");
  return response.data;
}
