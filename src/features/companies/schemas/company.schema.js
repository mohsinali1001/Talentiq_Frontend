import { z } from "zod";

/**
 * Matches backend CompanyUpsertRequest (extra="forbid"):
 * - company_name: str (2..150)
 * - industry: str (2..100)
 * - website: str | None (default=None, max_length=200)
 * - headquarters: str (default="Remote", max_length=120)
 * - company_size: str (default="11-50", max_length=40)
 * - description: str (10..2000)
 */
export const companyUpsertFormSchema = z.object({
  company_name: z
    .string()
    .trim()
    .min(2, "Company name must be at least 2 characters.")
    .max(150, "Company name must be 150 characters or fewer."),
  industry: z
    .string()
    .trim()
    .min(2, "Industry must be at least 2 characters.")
    .max(100, "Industry must be 100 characters or fewer."),
  website: z
    .string()
    .trim()
    .max(200, "Website must be 200 characters or fewer.")
    .optional()
    .default(""),
  headquarters: z
    .string()
    .trim()
    .min(1, "Headquarters is required.")
    .max(120, "Headquarters must be 120 characters or fewer."),
  company_size: z
    .string()
    .trim()
    .min(1, "Company size is required.")
    .max(40, "Company size must be 40 characters or fewer."),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters.")
    .max(2000, "Description must be 2,000 characters or fewer."),
});

export const companyUpsertPayloadSchema = z
  .object({
    company_name: z.string().trim().min(2).max(150),
    industry: z.string().trim().min(2).max(100),
    website: z.string().trim().max(200).nullable(),
    headquarters: z.string().trim().max(120),
    company_size: z.string().trim().max(40),
    description: z.string().trim().min(10).max(2000),
  })
  .strict();

export function toCompanyUpsertPayload(formValues) {
  const websiteTrimmed =
    typeof formValues.website === "string" ? formValues.website.trim() : "";

  return companyUpsertPayloadSchema.parse({
    company_name: formValues.company_name.trim(),
    industry: formValues.industry.trim(),
    website: websiteTrimmed ? websiteTrimmed : null,
    headquarters: formValues.headquarters.trim() || "Remote",
    company_size: formValues.company_size.trim() || "11-50",
    description: formValues.description.trim(),
  });
}

export function getSafeExternalUrl(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return null;
}
