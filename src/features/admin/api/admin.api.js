import { api } from "../../../lib/api/client";

/**
 * Fetch aggregate platform/placement summary analytics.
 * GET /admin/summary (placement_officer, admin)
 */
export async function getAdminSummary() {
  const response = await api.get("/admin/summary");
  return response.data || {};
}

/**
 * Fetch paginated consented student placement records.
 * GET /admin/students (placement_officer only)
 */
export async function getConsentedStudents({ page = 1, page_size = 10 } = {}) {
  const response = await api.get("/admin/students", {
    params: { page, page_size },
  });
  return {
    items: Array.isArray(response.data) ? response.data : [],
    meta: response.meta || { page, page_size, total: 0 },
  };
}

/**
 * Fetch paginated user profiles for role administration.
 * GET /admin/users (admin only)
 */
export async function getAdminUsers({ page = 1, page_size = 10 } = {}) {
  const response = await api.get("/admin/users", {
    params: { page, page_size },
  });
  return {
    items: Array.isArray(response.data) ? response.data : [],
    meta: response.meta || { page, page_size, total: 0 },
  };
}

/**
 * Update a target user's role.
 * PATCH /admin/users/{user_id}/role (admin only)
 * @param {string} userId
 * @param {{ role: string }} payload
 */
export async function updateUserRole(userId, payload) {
  const response = await api.patch(
    `/admin/users/${encodeURIComponent(userId)}/role`,
    payload,
  );
  return response.data;
}

/**
 * Create a new skill node.
 * POST /admin/skills (placement_officer, admin)
 */
export async function createSkillNode(payload) {
  const response = await api.post("/admin/skills", payload);
  return response.data;
}

/**
 * Update an existing skill node.
 * PATCH /admin/skills/{skill_id} (placement_officer, admin)
 */
export async function updateSkillNode(skillId, payload) {
  const response = await api.patch(
    `/admin/skills/${encodeURIComponent(skillId)}`,
    payload,
  );
  return response.data;
}

/**
 * Delete a skill node.
 * DELETE /admin/skills/{skill_id} (placement_officer, admin)
 */
export async function deleteSkillNode(skillId) {
  const response = await api.delete(
    `/admin/skills/${encodeURIComponent(skillId)}`,
  );
  return response.data;
}

/**
 * Create a directed prerequisite edge between two skill nodes.
 * POST /admin/skill-edges (placement_officer, admin)
 */
export async function createSkillEdge(payload) {
  const response = await api.post("/admin/skill-edges", payload);
  return response.data;
}

/**
 * Delete a prerequisite skill edge by ID.
 * DELETE /admin/skill-edges/{edge_id} (placement_officer, admin)
 */
export async function deleteSkillEdge(edgeId) {
  const response = await api.delete(
    `/admin/skill-edges/${encodeURIComponent(edgeId)}`,
  );
  return response.data;
}

/**
 * Create a career role in the skill graph.
 * POST /admin/roles (placement_officer, admin)
 */
export async function createCareerRole(payload) {
  const response = await api.post("/admin/roles", payload);
  return response.data;
}

/**
 * Update a career role by ID.
 * PATCH /admin/roles/{role_id} (placement_officer, admin)
 */
export async function updateCareerRole(roleId, payload) {
  const response = await api.patch(
    `/admin/roles/${encodeURIComponent(roleId)}`,
    payload,
  );
  return response.data;
}

/**
 * Delete a career role by ID.
 * DELETE /admin/roles/{role_id} (placement_officer, admin)
 */
export async function deleteCareerRole(roleId) {
  const response = await api.delete(
    `/admin/roles/${encodeURIComponent(roleId)}`,
  );
  return response.data;
}
