import { z } from "zod";

export const startQuizSchema = z
  .object({
    topic: z
      .string()
      .trim()
      .min(2, "Topic must be at least 2 characters.")
      .max(60, "Topic must be 60 characters or fewer."),
  })
  .strict();

export const submitQuizSchema = z
  .object({
    topic: z
      .string()
      .trim()
      .min(2, "Topic must be at least 2 characters.")
      .max(60, "Topic must be 60 characters or fewer."),
    answers: z
      .record(
        z.string().regex(/^\d+$/, "Question ID must be a whole number."),
        z.number().int().min(0, "Invalid option index."),
      )
      .refine(
        (map) => Object.keys(map).length >= 1,
        "Please answer at least one question before submitting.",
      ),
  })
  .strict();

export function formatTopicTitle(topic) {
  if (!topic || typeof topic !== "string") return "";
  return topic
    .split(/[-_]/g)
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ""))
    .join(" ");
}
