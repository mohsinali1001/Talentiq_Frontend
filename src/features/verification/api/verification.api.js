import { api } from "../../../lib/api/client";

export async function getMyVerification() {
  const response = await api.get("/university/verify-request/me");
  return response.data;
}

export async function submitVerification(payload) {
  const response = await api.post("/university/verify-request", payload);
  return response.data;
}

export async function getVerifications(status) {
  const response = await api.get("/university/verifications", {
    params: status ? { status } : undefined,
  });
  return response.data;
}

export async function reviewVerification(studentId, payload) {
  const response = await api.post(
    `/university/verifications/${studentId}/review`,
    payload,
  );
  return response.data;
}
