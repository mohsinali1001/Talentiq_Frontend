import { api } from "../../../lib/api/client";

export async function getAttritionSchema() {
  const response = await api.get("/attrition/schema");
  return response.data;
}

export async function predictAttrition(payload) {
  const response = await api.post("/attrition/predict", payload);
  return response.data;
}
