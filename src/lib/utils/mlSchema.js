import { z } from "zod";

export function parseRequiredSchemaNumber(
  fieldLabel,
  { integer = false, min, max },
) {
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
      .refine((val) => min === undefined || val >= min, {
        message: `${fieldLabel} must be at least ${min}.`,
      })
      .refine((val) => max === undefined || val <= max, {
        message: `${fieldLabel} must be at most ${max}.`,
      }),
  );
}

/**
 * Builds a strict Zod object schema dynamically from backend /schema fields
 * merged with authoritative Pydantic constraints.
 */
export function buildSchemaValidation(
  schemaFields = [],
  { labelMap = {}, constraintsMap = {} } = {},
) {
  const shape = {};

  for (const field of schemaFields) {
    const key = field.api_field;
    if (!key) continue;

    const label = labelMap[key] || field.dataset_column || key;
    const hardOverrides = constraintsMap[key] || {};

    if (field.type === "enum") {
      const values = Array.isArray(field.allowed_values)
        ? field.allowed_values
        : hardOverrides.allowed_values || [];
      if (values.length > 0) {
        shape[key] = z.enum(values, {
          error: `Please select a valid ${label.toLowerCase()}.`,
        });
      } else {
        shape[key] = z.string().min(1, `${label} is required.`);
      }
    } else {
      const isInteger = field.type === "int";
      const min =
        hardOverrides.min ??
        (Array.isArray(field.hard_range) ? field.hard_range[0] : undefined);
      const max =
        hardOverrides.max ??
        (Array.isArray(field.hard_range) ? field.hard_range[1] : undefined);

      shape[key] = parseRequiredSchemaNumber(label, {
        integer: isInteger,
        min,
        max,
      });
    }
  }

  return z.object(shape);
}

export function buildEmptySchemaValues(schemaFields = []) {
  const values = {};
  for (const field of schemaFields) {
    if (!field?.api_field) continue;
    values[field.api_field] = field.default ?? "";
  }
  return values;
}
