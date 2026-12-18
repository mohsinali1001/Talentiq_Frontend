import { z } from "zod";

export const MAX_RESUME_PDF_BYTES = 10 * 1024 * 1024; // 10 MB backend limit

export const resumeTextParseSchema = z.object({
  resume_text: z
    .string()
    .refine(
      (val) => val.trim().length > 0,
      "Please paste your resume text before parsing.",
    )
    .refine(
      (val) => val.length >= 30,
      "Resume text must be at least 30 characters.",
    )
    .refine(
      (val) => val.length <= 100_000,
      "Resume text must be 100,000 characters or fewer.",
    ),
});

export const atsScoreFormSchema = z.object({
  resume_text: z
    .string()
    .refine(
      (val) => val.trim().length > 0,
      "Resume text is required.",
    )
    .refine(
      (val) => val.length >= 30,
      "Resume text must be at least 30 characters.",
    )
    .refine(
      (val) => val.length <= 100_000,
      "Resume text must be 100,000 characters or fewer.",
    ),
  job_title: z
    .string()
    .trim()
    .min(2, "Job title must be at least 2 characters.")
    .max(150, "Job title must be 150 characters or fewer."),
  job_description: z
    .string()
    .refine(
      (val) => val.trim().length > 0,
      "Job description is required.",
    )
    .refine(
      (val) => val.length >= 20,
      "Job description must be at least 20 characters.",
    )
    .refine(
      (val) => val.length <= 30_000,
      "Job description must be 30,000 characters or fewer.",
    ),
  required_skills_input: z.string().optional(),
});

export function parseSkillsInput(rawText) {
  if (!rawText || typeof rawText !== "string") return [];
  const seen = new Set();
  const skills = [];

  for (const part of rawText.split(/[,\n]/)) {
    const trimmed = part.trim();
    if (trimmed && !seen.has(trimmed.toLowerCase())) {
      seen.add(trimmed.toLowerCase());
      skills.push(trimmed);
    }
  }
  return skills;
}

export function validatePdfFile(file) {
  if (!file) {
    return "Please choose a PDF file to upload.";
  }

  const isPdfType =
    file.type === "application/pdf" ||
    file.name?.toLowerCase().endsWith(".pdf");

  if (!isPdfType) {
    return "Only PDF files (.pdf) are supported.";
  }

  if (file.size === 0) {
    return "The selected PDF file is empty.";
  }

  if (file.size > MAX_RESUME_PDF_BYTES) {
    return "PDF file exceeds the 10 MB backend size limit.";
  }

  return "";
}
