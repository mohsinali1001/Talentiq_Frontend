import { api } from "../../../lib/api/client";

export async function getPlacementSchema() {
  const response = await api.get("/placement/schema");
  return response.data;
}

export async function predictPlacement(payload) {
  const response = await api.post("/placement/predict", payload);
  return response.data;
}
