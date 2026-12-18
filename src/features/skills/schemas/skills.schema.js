import { z } from "zod";

export const PROFICIENCY_OPTIONS = [
  { value: 1, label: "Level 1 — Beginner" },
  { value: 2, label: "Level 2 — Intermediate" },
  { value: 3, label: "Level 3 — Advanced" },
];

export const userSkillItemSchema = z.object({
  skill_id: z.string().uuid("Invalid skill identifier."),
  proficiency_level: z
    .number()
    .int()
    .min(1, "Proficiency must be between 1 and 3.")
    .max(3, "Proficiency must be between 1 and 3."),
});

export const userSkillsReplaceSchema = z.object({
  skills: z.array(userSkillItemSchema),
});
