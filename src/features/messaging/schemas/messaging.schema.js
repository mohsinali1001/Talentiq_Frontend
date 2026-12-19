import { z } from "zod";

/**
 * Matches backend StartConversationRequest (extra="forbid"):
 * - application_id: str (1..100)
 */
export const startConversationSchema = z
  .object({
    application_id: z
      .string()
      .trim()
      .min(1, "Application ID is required.")
      .max(100, "Application ID must be 100 characters or fewer."),
  })
  .strict();

/**
 * Matches backend SendMessageRequest (extra="forbid"):
 * - body: str (1..4000)
 */
export const sendMessageFormSchema = z.object({
  body: z
    .string()
    .refine(
      (val) => val.trim().length >= 1,
      "Please enter a message before sending.",
    )
    .refine(
      (val) => val.length <= 4000,
      "Message must be 4,000 characters or fewer.",
    ),
});

export const sendMessagePayloadSchema = z
  .object({
    body: z
      .string()
      .trim()
      .min(1, "Message cannot be blank.")
      .max(4000, "Message must be 4,000 characters or fewer."),
  })
  .strict();

export function toSendMessagePayload(formValues) {
  return sendMessagePayloadSchema.parse({
    body: formValues.body.trim(),
  });
}

export function getCounterpartRoleLabel(conversation, currentUserId) {
  if (!conversation || !currentUserId) return "Participant";
  if (conversation.student_id === currentUserId) return "Recruiter";
  if (conversation.recruiter_id === currentUserId) return "Candidate";
  return "Participant";
}
