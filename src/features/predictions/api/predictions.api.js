import { api } from "../../../lib/api/client";
import { downloadApiFile } from "../../../lib/api/download";

export async function getPredictions({
  type,
  from,
  to,
  page = 1,
  page_size = 10,
} = {}) {
  const params = { page, page_size };
  if (type) params.type = type;
  if (from) params.from = from;
  if (to) params.to = to;

  const response = await api.get("/predictions", { params });
  return {
    items: Array.isArray(response.data) ? response.data : [],
    meta: response.meta || { page, page_size, total: 0 },
  };
}

export async function getPredictionById(predictionId) {
  const response = await api.get(`/predictions/${predictionId}`);
  return response.data;
}

export async function deletePrediction(predictionId) {
  const response = await api.delete(`/predictions/${predictionId}`);
  return response.data;
}

export async function exportPredictions() {
  return downloadApiFile("/predictions/export", "talentiq_predictions.csv");
}

export async function getModels() {
  const response = await api.get("/models");
  return Array.isArray(response.data) ? response.data : [];
}
