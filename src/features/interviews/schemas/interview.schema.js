import { z } from "zod";
import { parseSkillsInput } from "../../resume/schemas/resume.schema.js";

export const DIFFICULTY_OPTIONS = ["mixed", "easy", "medium", "hard"];

export const DIFFICULTY_LABELS = {
  mixed: "Mixed",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

/**
 * Matches backend StartInterviewRequest (extra="forbid"):
 * - target_role: str (2..120)
 * - skills: list[str] (default [])
 * - num_questions: int (3..12, default 6)
 * - difficulty: ^(easy|medium|hard|mixed)$ (default "mixed")
 */
export const startInterviewFormSchema = z.object({
  target_role: z
    .string()
    .trim()
    .min(2, "Target role must be at least 2 characters.")
    .max(120, "Target role must be 120 characters or fewer."),
  skills_text: z
    .string()
    .max(1000, "Skills input must be 1000 characters or fewer.")
    .optional()
    .default(""),
  num_questions: z.coerce
    .number({ invalid_type_error: "Enter a whole number between 3 and 12." })
    .int("Number of questions must be a whole number.")
    .min(3, "Minimum 3 questions.")
    .max(12, "Maximum 12 questions."),
  difficulty: z.enum(["easy", "medium", "hard", "mixed"], {
    message: "Select a valid difficulty level.",
  }),
});

export const startInterviewPayloadSchema = z
  .object({
    target_role: z.string().trim().min(2).max(120),
    skills: z.array(z.string().trim().min(1)).default([]),
    num_questions: z.number().int().min(3).max(12).default(6),
    difficulty: z.enum(["easy", "medium", "hard", "mixed"]).default("mixed"),
  })
  .strict();

export function toStartInterviewPayload(formValues) {
  return startInterviewPayloadSchema.parse({
    target_role: formValues.target_role.trim(),
    skills: parseSkillsInput(formValues.skills_text || ""),
    num_questions: Number(formValues.num_questions),
    difficulty: formValues.difficulty,
  });
}

/**
 * Matches backend SubmitAnswerRequest (extra="forbid"):
 * - question_id: int (ge=1)
 * - answer_text: str (1..10000)
 */
export const submitAnswerFormSchema = z.object({
  answer_text: z
    .string()
    .refine(
      (val) => val.trim().length >= 1,
      "Please enter your answer before submitting.",
    )
    .refine(
      (val) => val.length <= 10000,
      "Answer must be 10,000 characters or fewer.",
    ),
});

export const submitAnswerPayloadSchema = z
  .object({
    question_id: z.number().int().min(1),
    answer_text: z
      .string()
      .min(1)
      .max(10000)
      .refine((val) => val.trim().length >= 1, "Answer cannot be blank."),
  })
  .strict();

export function formatDifficultyLabel(difficulty) {
  if (!difficulty) return null;
  const key = String(difficulty).toLowerCase();
  return DIFFICULTY_LABELS[key] || String(difficulty);
}

export function formatInterviewStatusLabel(status) {
  if (status === "completed") return "Completed";
  if (status === "in_progress") return "In Progress";
  return status ? String(status) : "Unknown";
}
