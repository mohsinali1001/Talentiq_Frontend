import { api } from "../../../lib/api/client";

/**
 * Fetch university-verified student talent directory with optional search query.
 * GET /companies/talent-directory?q=...
 * @param {string} [q]
 */
export async function getTalentDirectory(q = "") {
  const params = {};
  const trimmed = typeof q === "string" ? q.trim() : "";
  if (trimmed) {
    params.q = trimmed;
  }

  const response = await api.get("/companies/talent-directory", { params });
  return Array.isArray(response.data) ? response.data : [];
}
