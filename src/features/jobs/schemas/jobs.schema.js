import { z } from "zod";

export const JOB_TYPES = ["full_time", "part_time", "internship", "contract"];

export const JOB_TYPE_LABELS = {
  full_time: "Full-time",
  part_time: "Part-time",
  internship: "Internship",
  contract: "Contract",
};

export const REMOTE_TYPES = ["remote", "hybrid", "onsite"];

export const REMOTE_TYPE_LABELS = {
  remote: "Remote",
  hybrid: "Hybrid",
  onsite: "On-site",
};

export const JOB_STATUS_LABELS = {
  active: "Active",
  paused: "Paused",
  closed: "Closed",
};

export const APPLICATION_STATUSES = [
  "applied",
  "under_review",
  "shortlisted",
  "interview",
  "accepted",
  "rejected",
];

export const APPLICATION_PROGRESS_STAGES = [
  "applied",
  "under_review",
  "shortlisted",
  "interview",
  "accepted",
];

export const APPLICATION_STATUS_META = {
  applied: {
    label: "Applied",
    classes: "border-blue-200 bg-blue-50 text-blue-800",
    description: "Your application has been submitted and recorded.",
  },
  under_review: {
    label: "Under Review",
    classes: "border-amber-200 bg-amber-50 text-amber-800",
    description: "Your application is currently being reviewed.",
  },
  shortlisted: {
    label: "Shortlisted",
    classes: "border-indigo-200 bg-indigo-50 text-indigo-800",
    description: "You have been shortlisted for this opportunity.",
  },
  interview: {
    label: "Interview",
    classes: "border-purple-200 bg-purple-50 text-purple-800",
    description: "Your application has reached the interview stage.",
  },
  accepted: {
    label: "Accepted",
    classes: "border-emerald-200 bg-emerald-50 text-emerald-800",
    description: "Your application has been accepted.",
  },
  rejected: {
    label: "Rejected",
    classes: "border-red-200 bg-red-50 text-red-800",
    description: "This application was not selected to move forward.",
  },
};

export const jobFilterSchema = z
  .object({
    q: z.string().max(100, "Search query must be 100 characters or fewer.").optional().default(""),
    job_type: z
      .union([z.literal(""), z.enum(JOB_TYPES)])
      .optional()
      .default(""),
    remote_type: z
      .union([z.literal(""), z.enum(REMOTE_TYPES)])
      .optional()
      .default(""),
  })
  .strict();

/**
 * Matches backend JobApplyRequest (extra="forbid"):
 * - resume_text: str (min_length=30, max_length=100_000)
 * - cover_letter: str | None (default=None, max_length=5_000)
 */
export const jobApplyFormSchema = z.object({
  resume_text: z
    .string()
    .refine(
      (val) => val.trim().length >= 30,
      "Resume text must be at least 30 characters.",
    )
    .refine(
      (val) => val.length <= 100000,
      "Resume text must be 100,000 characters or fewer.",
    ),
  cover_letter: z
    .string()
    .max(5000, "Cover letter must be 5,000 characters or fewer.")
    .optional()
    .default(""),
});

export const jobApplyPayloadSchema = z
  .object({
    resume_text: z
      .string()
      .min(30, "Resume text must be at least 30 characters.")
      .max(100000, "Resume text must be 100,000 characters or fewer.")
      .refine(
        (val) => val.trim().length >= 30,
        "Resume text must contain at least 30 non-whitespace characters.",
      ),
    cover_letter: z
      .string()
      .max(5000, "Cover letter must be 5,000 characters or fewer.")
      .nullable(),
  })
  .strict();

export function toJobApplyPayload(formValues) {
  const coverTrimmed =
    typeof formValues.cover_letter === "string"
      ? formValues.cover_letter.trim()
      : "";

  return jobApplyPayloadSchema.parse({
    resume_text: formValues.resume_text.trim(),
    cover_letter: coverTrimmed ? coverTrimmed : null,
  });
}

export function formatJobTypeLabel(jobType) {
  if (!jobType) return null;
  return JOB_TYPE_LABELS[jobType] || String(jobType);
}

export function formatRemoteTypeLabel(remoteType) {
  if (!remoteType) return null;
  return REMOTE_TYPE_LABELS[remoteType] || String(remoteType);
}

export function formatJobStatusLabel(status) {
  if (!status) return null;
  return JOB_STATUS_LABELS[status] || String(status);
}

export function formatSalaryRange(minSalary, maxSalary) {
  const hasMin = typeof minSalary === "number" && !Number.isNaN(minSalary);
  const hasMax = typeof maxSalary === "number" && !Number.isNaN(maxSalary);

  if (!hasMin && !hasMax) return null;
  if (hasMin && hasMax) {
    return `${minSalary.toLocaleString()} – ${maxSalary.toLocaleString()}`;
  }
  if (hasMin) {
    return `From ${minSalary.toLocaleString()}`;
  }
  return `Up to ${maxSalary.toLocaleString()}`;
}

export function extractSavedJobRecord(savedRow) {
  if (!savedRow || typeof savedRow !== "object") {
    return { savedId: null, savedAt: null, jobId: null, job: null };
  }

  const nestedJob =
    savedRow.jobs && typeof savedRow.jobs === "object" ? savedRow.jobs : null;

  return {
    savedId: savedRow.id || null,
    savedAt: savedRow.created_at || null,
    jobId: savedRow.job_id || nestedJob?.id || null,
    job: nestedJob,
  };
}
