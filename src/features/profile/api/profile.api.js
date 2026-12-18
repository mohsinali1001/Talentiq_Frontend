import { api } from "../../../lib/api/client";

export async function getMyProfile() {
  const response = await api.get("/me");
  return response.data;
}

export async function updateMyProfile(payload) {
  const response = await api.patch("/me", payload);
  return response.data;
}

export async function getMyStudentProfile() {
  const response = await api.get("/me/student-profile");
  return response.data;
}

export async function updateMyStudentProfile(payload) {
  const response = await api.put("/me/student-profile", payload);
  return response.data;
}
