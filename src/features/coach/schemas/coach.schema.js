import { z } from "zod";

export const bulletImproveSchema = z.object({
  bullet: z
    .string()
    .refine((val) => val.trim().length > 0, "Please enter a resume bullet.")
    .refine(
      (val) => val.length >= 10,
      "Resume bullet must be at least 10 characters.",
    )
    .refine(
      (val) => val.length <= 500,
      "Resume bullet must be 500 characters or fewer.",
    ),
  target_role: z
    .string()
    .trim()
    .min(2, "Target role must be at least 2 characters.")
    .max(120, "Target role must be 120 characters or fewer."),
});

export const coachChatSchema = z.object({
  message: z
    .string()
    .refine((val) => val.trim().length > 0, "Please enter a message.")
    .refine(
      (val) => val.length >= 2,
      "Message must be at least 2 characters.",
    )
    .refine(
      (val) => val.length <= 2000,
      "Message must be 2,000 characters or fewer.",
    ),
  job_id: z.string().trim().optional(),
});
