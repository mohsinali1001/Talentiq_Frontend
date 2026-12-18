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

export const verificationSubmitSchema = z.object({
  university_name: z
    .string()
    .trim()
    .min(2, "University name must be at least 2 characters.")
    .max(150, "University name must be 150 characters or fewer."),
  degree: z
    .string()
    .trim()
    .min(2, "Degree must be at least 2 characters.")
    .max(120, "Degree must be 120 characters or fewer."),
  student_id_number: z
    .string()
    .trim()
    .min(2, "Student ID number must be at least 2 characters.")
    .max(60, "Student ID number must be 60 characters or fewer."),
  batch_year: parseRequiredNumber("Batch year", {
    integer: true,
    min: 2010,
    max: 2035,
  }),
  cgpa: parseRequiredNumber("CGPA", {
    min: 0,
    max: 10,
  }),
});

export const verificationReviewSchema = z.object({
  decision: z.enum(["approved", "rejected"]),
  remarks: z
    .string()
    .max(500, "Remarks must be 500 characters or fewer.")
    .nullable()
    .optional(),
});

export const VERIFICATION_STATUS_FILTERS = [
  { value: "", label: "All requests" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];
