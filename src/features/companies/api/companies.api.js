import { api } from "../../../lib/api/client";

/**
 * Fetch the public directory of registered companies.
 * GET /companies
 */
export async function getCompanies() {
  const response = await api.get("/companies");
  return Array.isArray(response.data) ? response.data : [];
}

/**
 * Fetch the authenticated recruiter/officer/admin's own company profile.
 * GET /companies/me
 */
export async function getMyCompany() {
  const response = await api.get("/companies/me");
  return response.data || null;
}

/**
 * Create or update the authenticated user's company profile.
 * PUT /companies/me
 * @param {{ company_name: string, industry: string, website: string | null, headquarters: string, company_size: string, description: string }} payload
 */
export async function upsertMyCompany(payload) {
  const response = await api.put("/companies/me", payload);
  return response.data;
}
