import { z } from "zod";

function parseRequiredNumber(fieldLabel, { integer = false, min, max }) {
  return z.preprocess(
    (value) => {
      if (value === "" || value === null || value === undefined) {
        return undefined;
      }
      const parsed = Number(value);
      return Number.isNaN(parsed) ? NaN : parsed;
    },
    z
      .number({
        error: (issue) =>
          issue.input === undefined
            ? `${fieldLabel} is required.`
            : `${fieldLabel} must be a valid number.`,
      })
      .refine((val) => !Number.isNaN(val), {
        message: `${fieldLabel} must be a valid number.`,
      })
      .refine((val) => !integer || Number.isInteger(val), {
        message: `${fieldLabel} must be a whole number.`,
      })
      .min(min, `${fieldLabel} must be at least ${min}.`)
      .max(max, `${fieldLabel} must be at most ${max}.`),
  );
}

export const personalProfileSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(1, "Full name is required.")
    .max(100, "Full name must be 100 characters or fewer."),
  consent_save_history: z.boolean(),
  consent_share_with_officers: z.boolean(),
});

export const academicProfileSchema = z.object({
  cgpa: parseRequiredNumber("CGPA", { min: 0, max: 10 }),
  internships: parseRequiredNumber("Internships", {
    integer: true,
    min: 0,
    max: 10,
  }),
  projects: parseRequiredNumber("Projects", {
    integer: true,
    min: 0,
    max: 20,
  }),
  certifications: parseRequiredNumber("Certifications", {
    integer: true,
    min: 0,
    max: 20,
  }),
  aptitude_score: parseRequiredNumber("Aptitude score", {
    integer: true,
    min: 0,
    max: 100,
  }),
  soft_skills_rating: parseRequiredNumber("Soft skills rating", {
    min: 0,
    max: 5,
  }),
  extracurricular_activities: z.enum(["Yes", "No"], {
    error: "Please select Yes or No.",
  }),
  placement_training: z.enum(["Yes", "No"], {
    error: "Please select Yes or No.",
  }),
  ssc_marks: parseRequiredNumber("SSC marks", {
    integer: true,
    min: 0,
    max: 100,
  }),
  hsc_marks: parseRequiredNumber("HSC marks", {
    integer: true,
    min: 0,
    max: 100,
  }),
});
