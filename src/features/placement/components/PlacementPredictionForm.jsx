import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RotateCcw, Sparkles } from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import { useToast } from "../../../app/providers/toastContext";
import SchemaFieldInput from "../../../components/shared/SchemaFieldInput";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { LoadingOverlay } from "../../../components/ui/Loader";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { buildEmptySchemaValues } from "../../../lib/utils/mlSchema";
import { useMyStudentProfileQuery } from "../../profile/hooks/useProfile";
import { usePredictPlacementMutation } from "../hooks/usePlacement";
import {
  buildPlacementValidationSchema,
  PLACEMENT_CONSTRAINTS,
  PLACEMENT_FIELD_LABELS,
  PLACEMENT_SECTIONS,
} from "../schemas/placement.schema";

export default function PlacementPredictionForm({ schema, onResult }) {
  const { role } = useAuth();
  const toast = useToast();
  const isStudent = role === "student";

  const studentProfileQuery = useMyStudentProfileQuery({ enabled: isStudent });
  const predictMutation = usePredictPlacementMutation();

  const [serverError, setServerError] = useState("");
  const prefilledFromProfile = useRef(false);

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
    () => buildPlacementValidationSchema(schemaFields),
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

  useEffect(() => {
    if (
      isStudent &&
      studentProfileQuery.data &&
      schemaFields.length > 0 &&
      !prefilledFromProfile.current
    ) {
      const next = { ...emptyDefaults };
      for (const field of schemaFields) {
        const key = field.api_field;
        if (studentProfileQuery.data[key] !== undefined && studentProfileQuery.data[key] !== null) {
          next[key] = studentProfileQuery.data[key];
        }
      }
      reset(next);
      prefilledFromProfile.current = true;
    }
  }, [isStudent, studentProfileQuery.data, schemaFields, emptyDefaults, reset]);

  const groupedSections = useMemo(() => {
    const assigned = new Set();
    const sections = PLACEMENT_SECTIONS.map((section) => {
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
        "Placement prediction generated",
        `Predicted outcome: ${result.predicted_label}`,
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
    <LoadingOverlay active={predictMutation.isPending} label="Running the placement model">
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
                    PLACEMENT_FIELD_LABELS[field.api_field] ||
                    field.dataset_column ||
                    field.api_field
                  }
                  constraint={PLACEMENT_CONSTRAINTS[field.api_field]}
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
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {predictMutation.isPending ? "Running prediction..." : "Predict placement"}
            </Button>
          </div>
        </div>
      </form>
    </LoadingOverlay>
  );
}
