import { z } from "zod";

/**
 * Matches backend RoleUpdateRequest.role exactly:
 * Literal["student", "placement_officer", "hr_demo", "admin"]
 * Note: "recruiter" is not accepted by backend RoleUpdateRequest.
 */
export const ASSIGNABLE_USER_ROLES = [
  "student",
  "placement_officer",
  "hr_demo",
  "admin",
];

export const SKILL_CATEGORIES = [
  "Foundation",
  "Data",
  "AI/ML",
  "Web",
  "Backend",
  "Engineering",
  "Soft skill",
];

export const UUID_SCHEMA = z.string().uuid("Enter a valid UUID.");

export const roleUpdateSchema = z
  .object({
    role: z.enum(ASSIGNABLE_USER_ROLES, {
      message: "Select a supported assignable role.",
    }),
  })
  .strict();

export const skillNodeCreateFormSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Slug must be at least 2 characters.")
    .max(80, "Slug must be 80 characters or fewer.")
    .regex(/^[a-z0-9-]+$/, "Slug may contain only lowercase letters, numbers, and hyphens."),
  skill_name: z
    .string()
    .trim()
    .min(2, "Skill name must be at least 2 characters.")
    .max(100, "Skill name must be 100 characters or fewer."),
  category: z.enum(SKILL_CATEGORIES),
  description: z
    .string()
    .max(250, "Description must be 250 characters or fewer.")
    .optional()
    .default(""),
  effort_weeks: z.coerce
    .number({ invalid_type_error: "Effort weeks must be a whole number." })
    .int("Effort weeks must be a whole number.")
    .min(1, "Minimum 1 week.")
    .max(26, "Maximum 26 weeks."),
  is_entry: z.boolean().default(false),
});

export const skillNodeCreatePayloadSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .min(2)
      .max(80)
      .regex(/^[a-z0-9-]+$/),
    skill_name: z.string().trim().min(2).max(100),
    category: z.enum(SKILL_CATEGORIES),
    description: z.string().trim().max(250).nullable(),
    effort_weeks: z.number().int().min(1).max(26),
    is_entry: z.boolean(),
  })
  .strict();

export function toSkillNodeCreatePayload(values) {
  const desc = typeof values.description === "string" ? values.description.trim() : "";
  return skillNodeCreatePayloadSchema.parse({
    slug: values.slug.trim(),
    skill_name: values.skill_name.trim(),
    category: values.category,
    description: desc ? desc : null,
    effort_weeks: Number(values.effort_weeks),
    is_entry: Boolean(values.is_entry),
  });
}

export const skillNodeUpdateFormSchema = z.object({
  skill_name: z
    .string()
    .trim()
    .min(2, "Skill name must be at least 2 characters.")
    .max(100, "Skill name must be 100 characters or fewer."),
  category: z.enum(SKILL_CATEGORIES),
  description: z
    .string()
    .max(250, "Description must be 250 characters or fewer.")
    .optional()
    .default(""),
  effort_weeks: z.coerce
    .number({ invalid_type_error: "Effort weeks must be a whole number." })
    .int("Effort weeks must be a whole number.")
    .min(1, "Minimum 1 week.")
    .max(26, "Maximum 26 weeks."),
  is_entry: z.boolean().default(false),
});

export const skillNodeUpdatePayloadSchema = z
  .object({
    skill_name: z.string().trim().min(2).max(100),
    category: z.enum(SKILL_CATEGORIES),
    description: z.string().trim().max(250).nullable(),
    effort_weeks: z.number().int().min(1).max(26),
    is_entry: z.boolean(),
  })
  .strict();

export function toSkillNodeUpdatePayload(values) {
  const desc = typeof values.description === "string" ? values.description.trim() : "";
  return skillNodeUpdatePayloadSchema.parse({
    skill_name: values.skill_name.trim(),
    category: values.category,
    description: desc ? desc : null,
    effort_weeks: Number(values.effort_weeks),
    is_entry: Boolean(values.is_entry),
  });
}

export const skillEdgeCreateSchema = z
  .object({
    from_skill_id: UUID_SCHEMA,
    to_skill_id: UUID_SCHEMA,
  })
  .strict()
  .refine(
    (vals) => vals.from_skill_id !== vals.to_skill_id,
    "Prerequisite and target skills must be different.",
  );

export const careerRoleCreateFormSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Slug must be at least 2 characters.")
    .max(80, "Slug must be 80 characters or fewer.")
    .regex(/^[a-z0-9-]+$/, "Slug may contain only lowercase letters, numbers, and hyphens."),
  role_name: z
    .string()
    .trim()
    .min(2, "Role name must be at least 2 characters.")
    .max(100, "Role name must be 100 characters or fewer."),
  description: z
    .string()
    .max(300, "Description must be 300 characters or fewer.")
    .optional()
    .default(""),
  goal_skill_id: UUID_SCHEMA,
  required_skill_ids: z.array(UUID_SCHEMA).default([]),
  is_active: z.boolean().default(true),
});

export const careerRoleCreatePayloadSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .min(2)
      .max(80)
      .regex(/^[a-z0-9-]+$/),
    role_name: z.string().trim().min(2).max(100),
    description: z.string().trim().max(300).nullable(),
    goal_skill_id: UUID_SCHEMA,
    required_skill_ids: z.array(UUID_SCHEMA),
    is_active: z.boolean(),
  })
  .strict();

export function toCareerRoleCreatePayload(values) {
  const desc = typeof values.description === "string" ? values.description.trim() : "";
  return careerRoleCreatePayloadSchema.parse({
    slug: values.slug.trim(),
    role_name: values.role_name.trim(),
    description: desc ? desc : null,
    goal_skill_id: values.goal_skill_id,
    required_skill_ids: Array.isArray(values.required_skill_ids)
      ? values.required_skill_ids
      : [],
    is_active: Boolean(values.is_active),
  });
}

export const careerRoleUpdateFormSchema = z.object({
  role_name: z
    .string()
    .trim()
    .min(2, "Role name must be at least 2 characters.")
    .max(100, "Role name must be 100 characters or fewer."),
  description: z
    .string()
    .max(300, "Description must be 300 characters or fewer.")
    .optional()
    .default(""),
  goal_skill_id: UUID_SCHEMA,
  required_skill_ids: z.array(UUID_SCHEMA).default([]),
  is_active: z.boolean().default(true),
});

export const careerRoleUpdatePayloadSchema = z
  .object({
    role_name: z.string().trim().min(2).max(100),
    description: z.string().trim().max(300).nullable(),
    goal_skill_id: UUID_SCHEMA,
    required_skill_ids: z.array(UUID_SCHEMA),
    is_active: z.boolean(),
  })
  .strict();

export function toCareerRoleUpdatePayload(values) {
  const desc = typeof values.description === "string" ? values.description.trim() : "";
  return careerRoleUpdatePayloadSchema.parse({
    role_name: values.role_name.trim(),
    description: desc ? desc : null,
    goal_skill_id: values.goal_skill_id,
    required_skill_ids: Array.isArray(values.required_skill_ids)
      ? values.required_skill_ids
      : [],
    is_active: Boolean(values.is_active),
  });
}

export function flattenGroupedSkills(grouped) {
  if (!grouped || typeof grouped !== "object") return [];
  const items = [];
  for (const [category, nodes] of Object.entries(grouped)) {
    if (!Array.isArray(nodes)) continue;
    for (const node of nodes) {
      if (node && typeof node === "object") {
        items.push({ ...node, category: node.category || category });
      }
    }
  }
  return items;
}
