import { z } from "zod";

export function parseCommaList(rawText) {
  if (!rawText || typeof rawText !== "string") return [];
  const seen = new Set();
  const items = [];
  for (const part of rawText.split(/[,\n]/)) {
    const cleaned = part.trim();
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    items.push(cleaned);
  }
  return items;
}

const candidateFormItemSchema = z.object({
  candidate_id: z
    .string()
    .trim()
    .min(1, "Candidate ID is required.")
    .max(100, "Max 100 characters."),
  candidate_name: z
    .string()
    .trim()
    .min(1, "Candidate name is required.")
    .max(100, "Max 100 characters."),
  rank: z.coerce
    .number({ invalid_type_error: "Rank must be a number." })
    .int("Rank must be a whole number.")
    .min(1, "Rank must be >= 1.")
    .max(1000, "Rank must be <= 1000."),
  available_slots_text: z
    .string()
    .refine(
      (val) => parseCommaList(val).length >= 1,
      "Enter at least one available slot.",
    ),
  rounds_text: z
    .string()
    .refine(
      (val) => parseCommaList(val).length >= 1,
      "Enter at least one interview round.",
    ),
});

const interviewerFormItemSchema = z.object({
  interviewer_id: z
    .string()
    .trim()
    .min(1, "Interviewer ID is required.")
    .max(100, "Max 100 characters."),
  name: z
    .string()
    .trim()
    .min(1, "Interviewer name is required.")
    .max(100, "Max 100 characters."),
  qualified_rounds_text: z
    .string()
    .refine(
      (val) => parseCommaList(val).length >= 1,
      "Enter at least one qualified round.",
    ),
  available_slots_text: z
    .string()
    .refine(
      (val) => parseCommaList(val).length >= 1,
      "Enter at least one available slot.",
    ),
});

const roomFormItemSchema = z.object({
  room_id: z
    .string()
    .trim()
    .min(1, "Room ID is required.")
    .max(100, "Max 100 characters."),
  name: z
    .string()
    .trim()
    .min(1, "Room name is required.")
    .max(100, "Max 100 characters."),
  available_slots_text: z
    .string()
    .refine(
      (val) => parseCommaList(val).length >= 1,
      "Enter at least one available slot.",
    ),
});

export const scheduleSolveFormSchema = z.object({
  slot_order_text: z
    .string()
    .refine(
      (val) => parseCommaList(val).length >= 1,
      "Define at least one time slot in order.",
    ),
  candidates: z
    .array(candidateFormItemSchema)
    .min(1, "Add at least one candidate."),
  interviewers: z
    .array(interviewerFormItemSchema)
    .min(1, "Add at least one interviewer."),
  rooms: z.array(roomFormItemSchema).min(1, "Add at least one room."),
});

export const scheduleSolvePayloadSchema = z
  .object({
    slot_order: z.array(z.string().min(1)).min(1),
    candidates: z
      .array(
        z
          .object({
            candidate_id: z.string().trim().min(1).max(100),
            candidate_name: z.string().trim().min(1).max(100),
            rank: z.number().int().min(1).max(1000),
            available_slots: z.array(z.string().min(1)).min(1),
            rounds: z.array(z.string().min(1)).min(1),
          })
          .strict(),
      )
      .min(1),
    interviewers: z
      .array(
        z
          .object({
            interviewer_id: z.string().trim().min(1).max(100),
            name: z.string().trim().min(1).max(100),
            qualified_rounds: z.array(z.string().min(1)).min(1),
            available_slots: z.array(z.string().min(1)).min(1),
          })
          .strict(),
      )
      .min(1),
    rooms: z
      .array(
        z
          .object({
            room_id: z.string().trim().min(1).max(100),
            name: z.string().trim().min(1).max(100),
            available_slots: z.array(z.string().min(1)).min(1),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

export function toScheduleSolvePayload(formValues) {
  return scheduleSolvePayloadSchema.parse({
    slot_order: parseCommaList(formValues.slot_order_text),
    candidates: formValues.candidates.map((c) => ({
      candidate_id: c.candidate_id.trim(),
      candidate_name: c.candidate_name.trim(),
      rank: Number(c.rank),
      available_slots: parseCommaList(c.available_slots_text),
      rounds: parseCommaList(c.rounds_text),
    })),
    interviewers: formValues.interviewers.map((i) => ({
      interviewer_id: i.interviewer_id.trim(),
      name: i.name.trim(),
      qualified_rounds: parseCommaList(i.qualified_rounds_text),
      available_slots: parseCommaList(i.available_slots_text),
    })),
    rooms: formValues.rooms.map((r) => ({
      room_id: r.room_id.trim(),
      name: r.name.trim(),
      available_slots: parseCommaList(r.available_slots_text),
    })),
  });
}

export const scheduleSaveFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Schedule title must be at least 2 characters.")
    .max(150, "Schedule title must be 150 characters or fewer."),
  job_id: z.string().trim().optional().default(""),
});

export const scheduleSavePayloadSchema = z
  .object({
    title: z.string().trim().min(2).max(150),
    job_id: z.string().min(1).nullable(),
    assignments: z.array(z.record(z.string(), z.unknown())).min(1),
  })
  .strict();

export function toScheduleSavePayload(formValues, assignments) {
  const jobIdTrimmed =
    typeof formValues.job_id === "string" ? formValues.job_id.trim() : "";

  return scheduleSavePayloadSchema.parse({
    title: formValues.title.trim(),
    job_id: jobIdTrimmed ? jobIdTrimmed : null,
    assignments,
  });
}
