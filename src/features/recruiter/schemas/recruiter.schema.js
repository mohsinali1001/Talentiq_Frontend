import { z } from "zod";
import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  REMOTE_TYPES,
} from "../../jobs/schemas/jobs.schema.js";
import { parseSkillsInput } from "../../resume/schemas/resume.schema.js";

export const JOB_STATUSES = ["active", "paused", "closed"];

export const AI_TIER_META = {
  green: {
    label: "Strong Match",
    classes: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  yellow: {
    label: "Moderate Match",
    classes: "border-amber-200 bg-amber-50 text-amber-800",
  },
  red: {
    label: "Low Match",
    classes: "border-red-200 bg-red-50 text-red-800",
  },
};

function parseOptionalNonNegativeInt(val) {
  if (val === "" || val === null || val === undefined) return null;
  const num = Number(val);
  return num;
}

/**
 * Matches backend JobDescriptionDraftRequest (extra="forbid"):
 * - title: str (2..150)
 * - company_name: str (2..120)
 * - required_skills: list[str] (min_length=1)
 * - experience_level: str (default="Junior / Mid-Level", max_length=60)
 * - remote_type: str (default="Hybrid", max_length=40)
 */
export const jobDescriptionDraftFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Job title must be at least 2 characters.")
    .max(150, "Job title must be 150 characters or fewer."),
  company_name: z
    .string()
    .trim()
    .min(2, "Company name must be at least 2 characters.")
    .max(120, "Company name must be 120 characters or fewer."),
  skills_text: z
    .string()
    .refine(
      (val) => parseSkillsInput(val).length >= 1,
      "Enter at least one required skill to generate a draft.",
    ),
  experience_level: z
    .string()
    .trim()
    .min(1, "Experience level is required.")
    .max(60, "Experience level must be 60 characters or fewer."),
  remote_type: z
    .string()
    .trim()
    .min(1, "Work arrangement is required.")
    .max(40, "Work arrangement must be 40 characters or fewer."),
});

export const jobDescriptionDraftPayloadSchema = z
  .object({
    title: z.string().trim().min(2).max(150),
    company_name: z.string().trim().min(2).max(120),
    required_skills: z.array(z.string().trim().min(1)).min(1),
    experience_level: z.string().trim().max(60),
    remote_type: z.string().trim().max(40),
  })
  .strict();

export function toJobDescriptionDraftPayload(formValues) {
  return jobDescriptionDraftPayloadSchema.parse({
    title: formValues.title.trim(),
    company_name: formValues.company_name.trim(),
    required_skills: parseSkillsInput(formValues.skills_text || ""),
    experience_level: formValues.experience_level.trim() || "Junior / Mid-Level",
    remote_type: formValues.remote_type.trim() || "Hybrid",
  });
}

/**
 * Matches backend JobCreateRequest (extra="forbid") + DB constraint min_salary <= max_salary.
 */
export const jobCreateFormSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(2, "Job title must be at least 2 characters.")
      .max(150, "Job title must be 150 characters or fewer."),
    company_name: z
      .string()
      .trim()
      .min(2, "Company name must be at least 2 characters.")
      .max(120, "Company name must be 120 characters or fewer."),
    description: z
      .string()
      .trim()
      .min(20, "Description must be at least 20 characters.")
      .max(30000, "Description must be 30,000 characters or fewer."),
    skills_text: z.string().optional().default(""),
    location: z
      .string()
      .trim()
      .min(1, "Location is required.")
      .max(120, "Location must be 120 characters or fewer."),
    job_type: z.enum(JOB_TYPES),
    remote_type: z.enum(REMOTE_TYPES),
    min_salary: z.preprocess(
      parseOptionalNonNegativeInt,
      z
        .number({ invalid_type_error: "Minimum salary must be a whole number." })
        .int("Minimum salary must be a whole number.")
        .min(0, "Minimum salary cannot be negative.")
        .nullable(),
    ),
    max_salary: z.preprocess(
      parseOptionalNonNegativeInt,
      z
        .number({ invalid_type_error: "Maximum salary must be a whole number." })
        .int("Maximum salary must be a whole number.")
        .min(0, "Maximum salary cannot be negative.")
        .nullable(),
    ),
  })
  .superRefine((values, ctx) => {
    if (
      typeof values.min_salary === "number" &&
      typeof values.max_salary === "number" &&
      values.min_salary > values.max_salary
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["max_salary"],
        message: "Maximum salary must be greater than or equal to minimum salary.",
      });
    }
  });

export const jobCreatePayloadSchema = z
  .object({
    title: z.string().trim().min(2).max(150),
    company_name: z.string().trim().min(2).max(120),
    description: z.string().trim().min(20).max(30000),
    required_skills: z.array(z.string().trim().min(1)),
    location: z.string().trim().max(120),
    job_type: z.enum(JOB_TYPES),
    remote_type: z.enum(REMOTE_TYPES),
    min_salary: z.number().int().min(0).nullable(),
    max_salary: z.number().int().min(0).nullable(),
  })
  .strict()
  .superRefine((values, ctx) => {
    if (
      typeof values.min_salary === "number" &&
      typeof values.max_salary === "number" &&
      values.min_salary > values.max_salary
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["max_salary"],
        message: "Maximum salary must be greater than or equal to minimum salary.",
      });
    }
  });

export function toJobCreatePayload(formValues) {
  return jobCreatePayloadSchema.parse({
    title: formValues.title.trim(),
    company_name: formValues.company_name.trim(),
    description: formValues.description.trim(),
    required_skills: parseSkillsInput(formValues.skills_text || ""),
    location: formValues.location.trim() || "Remote",
    job_type: formValues.job_type,
    remote_type: formValues.remote_type,
    min_salary: formValues.min_salary,
    max_salary: formValues.max_salary,
  });
}

/**
 * Matches backend JobUpdateRequest (extra="forbid"):
 * title, description, required_skills, location, status ("active" | "paused" | "closed")
 */
export const jobUpdateFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Job title must be at least 2 characters.")
    .max(150, "Job title must be 150 characters or fewer."),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters.")
    .max(30000, "Description must be 30,000 characters or fewer."),
  skills_text: z.string().optional().default(""),
  location: z
    .string()
    .trim()
    .min(1, "Location is required.")
    .max(120, "Location must be 120 characters or fewer."),
  status: z.enum(JOB_STATUSES),
});

export const jobUpdatePayloadSchema = z
  .object({
    title: z.string().trim().min(2).max(150),
    description: z.string().trim().min(20).max(30000),
    required_skills: z.array(z.string().trim().min(1)),
    location: z.string().trim().max(120),
    status: z.enum(JOB_STATUSES),
  })
  .strict();

export function toJobUpdatePayload(formValues) {
  return jobUpdatePayloadSchema.parse({
    title: formValues.title.trim(),
    description: formValues.description.trim(),
    required_skills: parseSkillsInput(formValues.skills_text || ""),
    location: formValues.location.trim() || "Remote",
    status: formValues.status,
  });
}

/**
 * Matches ApplicationStatusUpdateRequest (extra="forbid")
 */
export const applicationStatusFormSchema = z.object({
  status: z.enum(APPLICATION_STATUSES),
  recruiter_notes: z
    .string()
    .max(5000, "Notes must be 5,000 characters or fewer.")
    .optional()
    .default(""),
});

export const applicationStatusPayloadSchema = z
  .object({
    status: z.enum(APPLICATION_STATUSES),
    recruiter_notes: z.string().max(5000).nullable(),
  })
  .strict();

export function toApplicationStatusPayload(formValues) {
  const trimmedNotes =
    typeof formValues.recruiter_notes === "string"
      ? formValues.recruiter_notes.trim()
      : "";
  return applicationStatusPayloadSchema.parse({
    status: formValues.status,
    recruiter_notes: trimmedNotes ? trimmedNotes : null,
  });
}

/**
 * Matches BulkApplicationStatusRequest (extra="forbid"): 1..50 IDs
 */
export const bulkApplicationStatusPayloadSchema = z
  .object({
    application_ids: z.array(z.string().min(1)).min(1).max(50),
    status: z.enum(APPLICATION_STATUSES),
    recruiter_notes: z.string().max(5000).nullable(),
  })
  .strict();

/**
 * Matches CompareCandidatesRequest (extra="forbid"): 2..5 IDs
 */
export const compareCandidatesPayloadSchema = z
  .object({
    application_ids: z.array(z.string().min(1)).min(2).max(5),
  })
  .strict();

export function filterRecruiterJobs(jobs = [], userId, role) {
  if (!Array.isArray(jobs)) return [];
  if (role === "admin") return jobs;
  if (!userId) return [];
  return jobs.filter((job) => job?.recruiter_id === userId);
}

export function filterAndSortApplicants(
  applicants = [],
  { statusFilter = "", sortBy = "score_desc" } = {},
) {
  if (!Array.isArray(applicants)) return [];

  const filtered = statusFilter
    ? applicants.filter((item) => item?.status === statusFilter)
    : [...applicants];

  filtered.sort((a, b) => {
    if (sortBy === "rank_asc") {
      const rA = typeof a?.rank === "number" ? a.rank : Number.MAX_SAFE_INTEGER;
      const rB = typeof b?.rank === "number" ? b.rank : Number.MAX_SAFE_INTEGER;
      if (rA !== rB) return rA - rB;
    }
    if (sortBy === "newest") {
      const tA = a?.created_at ? new Date(a.created_at).getTime() : 0;
      const tB = b?.created_at ? new Date(b.created_at).getTime() : 0;
      return tB - tA;
    }
    const sA = typeof a?.ai_score === "number" ? a.ai_score : -1;
    const sB = typeof b?.ai_score === "number" ? b.ai_score : -1;
    return sB - sA;
  });

  return filtered;
}
