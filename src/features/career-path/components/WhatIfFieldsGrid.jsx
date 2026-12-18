import FormField from "../../../components/ui/FormField";

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const NUMERIC_FIELDS = [
  { name: "cgpa", label: "CGPA (0–10)", step: "0.01", min: 0, max: 10 },
  { name: "ssc_marks", label: "SSC marks (%)", step: "1", min: 0, max: 100 },
  { name: "hsc_marks", label: "HSC marks (%)", step: "1", min: 0, max: 100 },
  { name: "internships", label: "Internships", step: "1", min: 0, max: 10 },
  { name: "projects", label: "Projects", step: "1", min: 0, max: 20 },
  { name: "certifications", label: "Certifications", step: "1", min: 0, max: 20 },
  {
    name: "aptitude_score",
    label: "Aptitude score (0–100)",
    step: "1",
    min: 0,
    max: 100,
  },
  {
    name: "soft_skills_rating",
    label: "Soft skills (0–5)",
    step: "0.1",
    min: 0,
    max: 5,
  },
];

export default function WhatIfFieldsGrid({ prefix, register, errors }) {
  const sectionErrors = errors?.[prefix] || {};

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {NUMERIC_FIELDS.map((field) => {
        const fieldId = `${prefix}-${field.name}`;
        return (
          <FormField
            key={fieldId}
            id={fieldId}
            label={field.label}
            required
            error={sectionErrors[field.name]?.message}
          >
            <input
              id={fieldId}
              type="number"
              step={field.step}
              min={field.min}
              max={field.max}
              {...register(`${prefix}.${field.name}`)}
              className={INPUT_CLASS}
            />
          </FormField>
        );
      })}

      <FormField
        id={`${prefix}-extracurricular_activities`}
        label="Extracurricular activities"
        required
        error={sectionErrors.extracurricular_activities?.message}
      >
        <select
          id={`${prefix}-extracurricular_activities`}
          {...register(`${prefix}.extracurricular_activities`)}
          className={INPUT_CLASS}
        >
          <option value="">Select Yes or No</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </FormField>

      <FormField
        id={`${prefix}-placement_training`}
        label="Placement training"
        required
        error={sectionErrors.placement_training?.message}
      >
        <select
          id={`${prefix}-placement_training`}
          {...register(`${prefix}.placement_training`)}
          className={INPUT_CLASS}
        >
          <option value="">Select Yes or No</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </FormField>
    </div>
  );
}
