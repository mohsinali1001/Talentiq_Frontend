import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FlaskConical, RotateCcw } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import SchemaFieldInput from "../../../components/shared/SchemaFieldInput";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { buildEmptySchemaValues } from "../../../lib/utils/mlSchema";
import { usePredictAttritionMutation } from "../hooks/useAttrition";
import {
  ATTRITION_CONSTRAINTS,
  ATTRITION_FIELD_LABELS,
  ATTRITION_SECTIONS,
  buildAttritionValidationSchema,
} from "../schemas/attrition.schema";

export default function AttritionPredictionForm({ schema, onResult }) {
  const toast = useToast();
  const predictMutation = usePredictAttritionMutation();
  const [serverError, setServerError] = useState("");

  const schemaFields = useMemo(
    () => (Array.isArray(schema?.fields) ? schema.fields : []),
    [schema],
  );

  const fieldMap = useMemo(() => {
    const map = new Map();
    for (const field of schemaFields) {
      map.set(field.api_field, field);
    }
    return map;
  }, [schemaFields]);

  const validationSchema = useMemo(
    () => buildAttritionValidationSchema(schemaFields),
    [schemaFields],
  );

  const emptyDefaults = useMemo(
    () => buildEmptySchemaValues(schemaFields),
    [schemaFields],
  );

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: emptyDefaults,
  });

  const groupedSections = useMemo(() => {
    const assigned = new Set();
    const sections = ATTRITION_SECTIONS.map((section) => {
      const items = section.fields
        .map((name) => {
          const f = fieldMap.get(name);
          if (f) assigned.add(name);
          return f;
        })
        .filter(Boolean);
      return { title: section.title, fields: items };
    }).filter((s) => s.fields.length > 0);

    const extra = schemaFields.filter((f) => !assigned.has(f.api_field));
    if (extra.length > 0) {
      sections.push({ title: "Additional model inputs", fields: extra });
    }
    return sections;
  }, [fieldMap, schemaFields]);

  async function onSubmit(values) {
    setServerError("");

    try {
      const result = await predictMutation.mutateAsync(values);
      onResult(result);
      toast.success(
        "Attrition demonstration completed",
        `Model output label: ${result.predicted_label}`,
      );
    } catch (error) {
      const knownFields = schemaFields.map((f) => f.api_field);
      const message = applyServerValidationErrors(error, setError, knownFields);
      setServerError(message);
    }
  }

  function handleReset() {
    setServerError("");
    reset(emptyDefaults);
    onResult(null);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      {groupedSections.map((section) => (
        <Card key={section.title} className="p-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-base font-semibold text-slate-900">
              {section.title}
            </h2>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {section.fields.map((field) => (
              <SchemaFieldInput
                key={field.api_field}
                field={field}
                label={
                  ATTRITION_FIELD_LABELS[field.api_field] ||
                  field.dataset_column ||
                  field.api_field
                }
                constraint={ATTRITION_CONSTRAINTS[field.api_field]}
                register={register}
                error={errors[field.api_field]?.message}
                disabled={predictMutation.isPending}
              />
            ))}
          </div>
        </Card>
      ))}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-6 py-4">
        <div className="text-xs text-slate-500">
          {schema?.algorithm && (
            <span>
              Model: <strong className="text-slate-700">{schema.algorithm}</strong>
              {schema.version ? ` v${schema.version}` : ""}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="secondary"
            disabled={predictMutation.isPending}
            onClick={handleReset}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset inputs
          </Button>
          <Button type="submit" isLoading={predictMutation.isPending}>
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            {predictMutation.isPending
              ? "Running demonstration..."
              : "Run attrition demonstration"}
          </Button>
        </div>
      </div>
    </form>
  );
}
