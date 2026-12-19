import { api } from "../../../lib/api/client";

/**
 * Fetch active public job listings with optional supported filters.
 * GET /jobs?q=...&job_type=...&remote_type=...
 * @param {{ q?: string, job_type?: string, remote_type?: string }} [filters]
 */
export async function getJobs(filters = {}) {
  const params = {};
  const trimmedQuery =
    typeof filters.q === "string" ? filters.q.trim() : "";

  if (trimmedQuery) {
    params.q = trimmedQuery;
  }
  if (filters.job_type) {
    params.job_type = filters.job_type;
  }
  if (filters.remote_type) {
    params.remote_type = filters.remote_type;
  }

  const response = await api.get("/jobs", { params });
  return Array.isArray(response.data) ? response.data : [];
}

/**
 * Fetch public details for a single job posting.
 * GET /jobs/{job_id}
 * @param {string} jobId
 */
export async function getJobById(jobId) {
  const response = await api.get(`/jobs/${encodeURIComponent(jobId)}`);
  return response.data;
}

/**
 * Save a job for the authenticated student/admin user.
 * POST /jobs/{job_id}/save
 * @param {string} jobId
 */
export async function saveJob(jobId) {
  const response = await api.post(`/jobs/${encodeURIComponent(jobId)}/save`);
  return response.data;
}

/**
 * Remove a saved job for the authenticated student/admin user.
 * DELETE /jobs/{job_id}/save
 * @param {string} jobId
 */
export async function unsaveJob(jobId) {
  const response = await api.delete(`/jobs/${encodeURIComponent(jobId)}/save`);
  return response.data;
}

/**
 * Submit a student/admin application for a specific active job.
 * POST /jobs/{job_id}/apply
 * @param {string} jobId
 * @param {{ resume_text: string, cover_letter: string | null }} payload
 */
export async function applyToJob(jobId, payload) {
  const response = await api.post(
    `/jobs/${encodeURIComponent(jobId)}/apply`,
    payload,
  );
  return response.data;
}

/**
 * Fetch saved jobs for the authenticated student/admin user.
 * GET /jobs/saved/me
 */
export async function getMySavedJobs() {
  const response = await api.get("/jobs/saved/me");
  return Array.isArray(response.data) ? response.data : [];
}

/**
 * Fetch personal job applications for the authenticated student/admin user.
 * GET /jobs/applications/me
 */
export async function getMyApplications() {
  const response = await api.get("/jobs/applications/me");
  return Array.isArray(response.data) ? response.data : [];
}
