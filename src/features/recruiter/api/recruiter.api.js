import { api } from "../../../lib/api/client";
import { downloadApiFile } from "../../../lib/api/download";

/**
 * Fetch recruiter analytics overview for the authenticated recruiter/officer/hr_demo/admin.
 * GET /analytics/recruiter-overview
 */
export async function getRecruiterOverview() {
  const response = await api.get("/analytics/recruiter-overview");
  return response.data;
}

/**
 * Generate a draft job description using backend AI template service.
 * POST /jobs/ai-description
 * @param {{ title: string, company_name: string, required_skills: string[], experience_level?: string, remote_type?: string }} payload
 */
export async function generateJobDescriptionDraft(payload) {
  const response = await api.post("/jobs/ai-description", payload);
  return response.data;
}

/**
 * Create a new job posting.
 * POST /jobs
 */
export async function createRecruiterJob(payload) {
  const response = await api.post("/jobs", payload);
  return response.data;
}

/**
 * Update an owned job posting.
 * PATCH /jobs/{job_id}
 */
export async function updateRecruiterJob(jobId, payload) {
  const response = await api.patch(`/jobs/${encodeURIComponent(jobId)}`, payload);
  return response.data;
}

/**
 * Fetch applicants for a specific recruiter-owned job.
 * GET /jobs/{job_id}/applications
 */
export async function getJobApplicants(jobId) {
  const response = await api.get(`/jobs/${encodeURIComponent(jobId)}/applications`);
  return Array.isArray(response.data) ? response.data : [];
}

/**
 * Update status and optional recruiter notes for a single application.
 * PATCH /jobs/applications/{application_id}/status
 */
export async function updateApplicationStatus(applicationId, payload) {
  const response = await api.patch(
    `/jobs/applications/${encodeURIComponent(applicationId)}/status`,
    payload,
  );
  return response.data;
}

/**
 * Bulk-update status for multiple selected applications (1..50).
 * PATCH /jobs/applications/bulk-status
 */
export async function bulkUpdateApplicationStatus(payload) {
  const response = await api.patch("/jobs/applications/bulk-status", payload);
  return response.data;
}

/**
 * Score and rank all applicants for a job in shared TF-IDF space on the backend.
 * POST /jobs/{job_id}/rank-all
 */
export async function rankAllCandidates(jobId) {
  const response = await api.post(`/jobs/${encodeURIComponent(jobId)}/rank-all`);
  return response.data;
}

/**
 * Compare 2 to 5 selected candidates for a job side-by-side.
 * POST /jobs/{job_id}/compare-candidates
 */
export async function compareCandidates(jobId, payload) {
  const response = await api.post(
    `/jobs/${encodeURIComponent(jobId)}/compare-candidates`,
    payload,
  );
  return response.data;
}

/**
 * Download job applicants ranking CSV as Blob.
 * GET /jobs/{job_id}/export
 */
export async function exportJobApplicationsCsv(jobId) {
  return downloadApiFile(
    `/jobs/${encodeURIComponent(jobId)}/export`,
    `job_${jobId}_ranking.csv`,
  );
}
