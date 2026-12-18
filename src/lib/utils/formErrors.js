/**
 * Maps normalized backend validation errors (422 details) onto React Hook Form fields.
 * Returns any unmapped/top-level message for banner display.
 */
export function applyServerValidationErrors(error, setError, knownFields = []) {
  const normalized = error?.normalized;
  if (!normalized) {
    return error?.message || "An unexpected error occurred.";
  }

  const details = Array.isArray(normalized.details) ? normalized.details : [];
  const fieldSet = new Set(knownFields);
  let mappedCount = 0;

  for (const item of details) {
    const fieldName = item?.field;
    const message = item?.message;
    if (
      typeof fieldName === "string" &&
      typeof message === "string" &&
      (fieldSet.size === 0 || fieldSet.has(fieldName)) &&
      fieldName !== "body"
    ) {
      setError(fieldName, { type: "server", message });
      mappedCount += 1;
    }
  }

  if (mappedCount > 0 && normalized.message === "Request validation failed.") {
    return "Please review the highlighted fields and try again.";
  }

  return normalized.message;
}
