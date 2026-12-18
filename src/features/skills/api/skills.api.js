import { api } from "../../../lib/api/client";

export async function getSkills() {
  const response = await api.get("/skills");
  return response.data;
}

export async function getMySkills() {
  const response = await api.get("/me/skills");
  return response.data;
}

export async function replaceMySkills(skills) {
  const response = await api.put("/me/skills", { skills });
  return response.data;
}
