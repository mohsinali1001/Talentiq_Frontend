import { buildSchemaValidation } from "../../../lib/utils/mlSchema.js";

export const PLACEMENT_DISCLAIMER_TEXT =
  "Placement predictions are statistical estimates based on historical training data. They do not guarantee employment or placement outcomes.";

export const PLACEMENT_FIELD_LABELS = {
  cgpa: "CGPA (0–10 scale)",
  internships: "Internships",
  projects: "Projects",
  certifications: "Workshops & Certifications",
  aptitude_score: "Aptitude Test Score",
  soft_skills_rating: "Soft Skills Rating (0–5)",
  extracurricular_activities: "Extracurricular Activities",
  placement_training: "Placement Training",
  ssc_marks: "SSC Marks (%)",
  hsc_marks: "HSC Marks (%)",
};

export const PLACEMENT_CONSTRAINTS = {
  cgpa: { min: 0, max: 10, step: "0.01" },
  internships: { min: 0, max: 10 },
  projects: { min: 0, max: 20 },
  certifications: { min: 0, max: 20 },
  aptitude_score: { min: 0, max: 100 },
  soft_skills_rating: { min: 0, max: 5, step: "0.1" },
  extracurricular_activities: { allowed_values: ["Yes", "No"] },
  placement_training: { allowed_values: ["Yes", "No"] },
  ssc_marks: { min: 0, max: 100 },
  hsc_marks: { min: 0, max: 100 },
};

export const PLACEMENT_SECTIONS = [
  {
    title: "Academic performance",
    fields: ["cgpa", "ssc_marks", "hsc_marks"],
  },
  {
    title: "Practical experience",
    fields: ["internships", "projects", "certifications"],
  },
  {
    title: "Skills, aptitude & preparation",
    fields: [
      "aptitude_score",
      "soft_skills_rating",
      "extracurricular_activities",
      "placement_training",
    ],
  },
];

export function buildPlacementValidationSchema(schemaFields = []) {
  return buildSchemaValidation(schemaFields, {
    labelMap: PLACEMENT_FIELD_LABELS,
    constraintsMap: PLACEMENT_CONSTRAINTS,
  });
}
