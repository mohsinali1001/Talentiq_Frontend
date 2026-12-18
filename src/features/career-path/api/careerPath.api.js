import { api } from "../../../lib/api/client";

export async function getCareerRoles() {
  const response = await api.get("/career-path/roles");
  return response.data;
}

export async function searchCareerPath(payload) {
  const response = await api.post("/career-path/search", payload);
  return response.data;
}

export async function compareCareerPaths(payload) {
  const response = await api.post("/career-path/compare", payload);
  return response.data;
}

export async function runPlacementWhatIf(payload) {
  const response = await api.post("/analytics/placement-what-if", payload);
  return response.data;
}
