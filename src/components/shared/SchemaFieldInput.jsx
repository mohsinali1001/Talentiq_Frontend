import FormField from "../../components/ui/FormField";

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function formatRangeHelper(field, constraint) {
  const hard = Array.isArray(field.hard_range)
    ? field.hard_range
    : constraint?.min !== undefined && constraint?.max !== undefined
      ? [constraint.min, constraint.max]
      : null;

  const trained = Array.isArray(field.trained_range) ? field.trained_range : null;

  const parts = [];
  if (hard) {
    parts.push(`Allowed: ${hard[0]}–${hard[1]}`);
  }
  if (trained) {
    parts.push(`Trained range: ${trained[0]}–${trained[1]}`);
  }
  if (field.type === "int") {
    parts.push("Whole number");
  }
  return parts.join(" · ");
}

export default function SchemaFieldInput({
  field,
  label,
  constraint,
  register,
  error,
  disabled = false,
}) {
  const fieldName = field.api_field;
  const fieldId = `ml-field-${fieldName}`;

  if (field.type === "enum") {
    const options = Array.isArray(field.allowed_values)
      ? field.allowed_values
      : [];

    return (
      <FormField id={fieldId} label={label} required error={error}>
        <select
          id={fieldId}
          disabled={disabled}
          {...register(fieldName)}
          className={INPUT_CLASS}
        >
          <option value="">Select {label}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </FormField>
    );
  }

  const min =
    constraint?.min ??
    (Array.isArray(field.hard_range) ? field.hard_range[0] : undefined);
  const max =
    constraint?.max ??
    (Array.isArray(field.hard_range) ? field.hard_range[1] : undefined);
  const step = field.type === "int" ? "1" : constraint?.step || "0.01";

  return (
    <FormField
      id={fieldId}
      label={label}
      required
      helperText={formatRangeHelper(field, constraint)}
      error={error}
    >
      <input
        id={fieldId}
        type="number"
        step={step}
        min={min}
        max={max}
        disabled={disabled}
        {...register(fieldName)}
        className={INPUT_CLASS}
      />
    </FormField>
  );
}
