import { api } from "../../../lib/api/client";

export async function parseResumePdf(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/resume/parse", formData);
  return response.data;
}

export async function parseResumeText(payload) {
  const response = await api.post("/resume/parse-text", payload);
  return response.data;
}

export async function scoreResume(payload) {
  const response = await api.post("/resume/ats-score", payload);
  return response.data;
}
