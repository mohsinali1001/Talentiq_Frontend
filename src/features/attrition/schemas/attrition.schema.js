import { buildSchemaValidation } from "../../../lib/utils/mlSchema.js";

export const ATTRITION_DISCLAIMER_TEXT =
  "This attrition model is for demonstration and educational purposes only. It must not be used for employment, hiring, termination, promotion, or other HR decisions.";

export const ATTRITION_FIELD_LABELS = {
  age: "Age",
  distance_from_home: "Distance from Home",
  education: "Education Level (1–5)",
  education_field: "Education Field",
  department: "Department",
  job_role: "Job Role",
  job_level: "Job Level (1–5)",
  business_travel: "Business Travel",
  over_time: "Overtime",
  monthly_income: "Monthly Income",
  daily_rate: "Daily Rate",
  hourly_rate: "Hourly Rate",
  monthly_rate: "Monthly Rate",
  percent_salary_hike: "Percent Salary Hike (%)",
  stock_option_level: "Stock Option Level (0–3)",
  total_working_years: "Total Working Years",
  num_companies_worked: "Number of Companies Worked",
  years_at_company: "Years at Company",
  years_in_current_role: "Years in Current Role",
  years_since_last_promotion: "Years Since Last Promotion",
  years_with_curr_manager: "Years with Current Manager",
  training_times_last_year: "Training Times Last Year",
  environment_satisfaction: "Environment Satisfaction (1–4)",
  job_involvement: "Job Involvement (1–4)",
  job_satisfaction: "Job Satisfaction (1–4)",
  relationship_satisfaction: "Relationship Satisfaction (1–4)",
  work_life_balance: "Work-Life Balance (1–4)",
  performance_rating: "Performance Rating (1–4)",
};

export const ATTRITION_CONSTRAINTS = {
  age: { min: 18, max: 65 },
  education: { min: 1, max: 5 },
  education_field: {
    allowed_values: [
      "Life Sciences",
      "Medical",
      "Marketing",
      "Technical Degree",
      "Other",
      "Human Resources",
    ],
  },
  department: {
    allowed_values: ["Research & Development", "Sales", "Human Resources"],
  },
  job_role: {
    allowed_values: [
      "Sales Executive",
      "Research Scientist",
      "Laboratory Technician",
      "Manufacturing Director",
      "Healthcare Representative",
      "Manager",
      "Sales Representative",
      "Research Director",
      "Human Resources",
    ],
  },
  job_level: { min: 1, max: 5 },
  business_travel: {
    allowed_values: ["Non-Travel", "Travel_Rarely", "Travel_Frequently"],
  },
  over_time: { allowed_values: ["Yes", "No"] },
  distance_from_home: { min: 0, max: 100 },
  monthly_income: { min: 0, max: 50000 },
  daily_rate: { min: 0, max: 5000 },
  hourly_rate: { min: 0, max: 500 },
  monthly_rate: { min: 0, max: 50000 },
  percent_salary_hike: { min: 0, max: 100 },
  stock_option_level: { min: 0, max: 3 },
  total_working_years: { min: 0, max: 50 },
  num_companies_worked: { min: 0, max: 20 },
  years_at_company: { min: 0, max: 50 },
  years_in_current_role: { min: 0, max: 50 },
  years_since_last_promotion: { min: 0, max: 50 },
  years_with_curr_manager: { min: 0, max: 50 },
  training_times_last_year: { min: 0, max: 20 },
  environment_satisfaction: { min: 1, max: 4 },
  job_involvement: { min: 1, max: 4 },
  job_satisfaction: { min: 1, max: 4 },
  relationship_satisfaction: { min: 1, max: 4 },
  work_life_balance: { min: 1, max: 4 },
  performance_rating: { min: 1, max: 4 },
};

export const ATTRITION_SECTIONS = [
  {
    title: "Personal information",
    fields: ["age", "distance_from_home"],
  },
  {
    title: "Education and job information",
    fields: [
      "education",
      "education_field",
      "department",
      "job_role",
      "job_level",
      "business_travel",
      "over_time",
    ],
  },
  {
    title: "Compensation information",
    fields: [
      "monthly_income",
      "daily_rate",
      "hourly_rate",
      "monthly_rate",
      "percent_salary_hike",
      "stock_option_level",
    ],
  },
  {
    title: "Work experience",
    fields: [
      "total_working_years",
      "num_companies_worked",
      "years_at_company",
      "years_in_current_role",
      "years_since_last_promotion",
      "years_with_curr_manager",
    ],
  },
  {
    title: "Workplace satisfaction",
    fields: [
      "environment_satisfaction",
      "job_involvement",
      "job_satisfaction",
      "relationship_satisfaction",
      "work_life_balance",
    ],
  },
  {
    title: "Performance and training",
    fields: ["performance_rating", "training_times_last_year"],
  },
];

export function buildAttritionValidationSchema(schemaFields = []) {
  return buildSchemaValidation(schemaFields, {
    labelMap: ATTRITION_FIELD_LABELS,
    constraintsMap: ATTRITION_CONSTRAINTS,
  }).superRefine((data, ctx) => {
    if (
      typeof data.years_at_company === "number" &&
      typeof data.total_working_years === "number" &&
      data.years_at_company > data.total_working_years
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["years_at_company"],
        message: "Years at company cannot exceed total working years.",
      });
    }

    if (
      typeof data.years_in_current_role === "number" &&
      typeof data.years_at_company === "number" &&
      data.years_in_current_role > data.years_at_company
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["years_in_current_role"],
        message: "Years in current role cannot exceed years at company.",
      });
    }

    if (
      typeof data.years_since_last_promotion === "number" &&
      typeof data.years_at_company === "number" &&
      data.years_since_last_promotion > data.years_at_company
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["years_since_last_promotion"],
        message: "Years since last promotion cannot exceed years at company.",
      });
    }

    if (
      typeof data.years_with_curr_manager === "number" &&
      typeof data.years_at_company === "number" &&
      data.years_with_curr_manager > data.years_at_company
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["years_with_curr_manager"],
        message: "Years with current manager cannot exceed years at company.",
      });
    }

    if (
      typeof data.total_working_years === "number" &&
      typeof data.age === "number" &&
      data.total_working_years > data.age - 15
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["total_working_years"],
        message: "Total working years cannot exceed age minus 15.",
      });
    }
  });
}
