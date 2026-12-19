import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { useUpsertCompanyMutation } from "../hooks/useCompanies";
import {
  companyUpsertFormSchema,
  toCompanyUpsertPayload,
} from "../schemas/company.schema";

const INPUT_CLASSES =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-50";

export default function CompanyProfileForm({ company }) {
  const toast = useToast();
  const upsertMutation = useUpsertCompanyMutation();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(companyUpsertFormSchema),
    values: {
      company_name: company?.company_name ?? "",
      industry: company?.industry ?? "",
      website: company?.website ?? "",
      headquarters: company?.headquarters ?? "Remote",
      company_size: company?.company_size ?? "11-50",
      description: company?.description ?? "",
    },
  });

  const descriptionValue = useWatch({ control, name: "description" }) ?? "";
  const busy = isSubmitting || upsertMutation.isPending;

  async function onSubmit(values) {
    setServerError("");
    try {
      const payload = toCompanyUpsertPayload(values);
      await upsertMutation.mutateAsync(payload);
      toast.success("Company profile saved.");
    } catch (err) {
      const mapped = applyServerValidationErrors(err, setError, [
        "company_name",
        "industry",
        "website",
        "headquarters",
        "company_size",
        "description",
      ]);
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to save company profile.";
      if (!mapped) {
        setServerError(message);
      } else {
        setServerError(message);
      }
      toast.error(message);
    }
  }

  return (
    <Card className="p-6">
      {serverError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="company_name"
            label="Company Name"
            required
            helperText="2–150 characters."
            error={errors.company_name?.message}
          >
            <input
              id="company_name"
              type="text"
              disabled={busy}
              placeholder="e.g., Acme Technologies"
              className={INPUT_CLASSES}
              {...register("company_name")}
            />
          </FormField>

          <FormField
            id="industry"
            label="Industry"
            required
            helperText="2–100 characters, e.g., FinTech, Enterprise SaaS."
            error={errors.industry?.message}
          >
            <input
              id="industry"
              type="text"
              disabled={busy}
              placeholder="e.g., Cloud Software"
              className={INPUT_CLASSES}
              {...register("industry")}
            />
          </FormField>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <FormField
            id="website"
            label="Website (optional)"
            helperText="Up to 200 characters."
            error={errors.website?.message}
          >
            <input
              id="website"
              type="url"
              disabled={busy}
              placeholder="https://example.com"
              className={INPUT_CLASSES}
              {...register("website")}
            />
          </FormField>

          <FormField
            id="headquarters"
            label="Headquarters"
            required
            helperText="Default: Remote (max 120 chars)."
            error={errors.headquarters?.message}
          >
            <input
              id="headquarters"
              type="text"
              disabled={busy}
              placeholder="Remote"
              className={INPUT_CLASSES}
              {...register("headquarters")}
            />
          </FormField>

          <FormField
            id="company_size"
            label="Company Size"
            required
            helperText="e.g., 11-50, 51-200 (max 40 chars)."
            error={errors.company_size?.message}
          >
            <input
              id="company_size"
              type="text"
              disabled={busy}
              placeholder="11-50"
              className={INPUT_CLASSES}
              {...register("company_size")}
            />
          </FormField>
        </div>

        <FormField
          id="description"
          label="Company Description"
          required
          helperText="10–2,000 characters describing your organization and mission."
          error={errors.description?.message}
        >
          <textarea
            id="description"
            rows={5}
            maxLength={2000}
            disabled={busy}
            placeholder="Describe what your company builds, team culture, and engineering focus..."
            className={INPUT_CLASSES}
            {...register("description")}
          />
          <p className="mt-1 text-right text-xs text-slate-500">
            {descriptionValue.length.toLocaleString()} / 2,000 characters
          </p>
        </FormField>

        <div className="flex justify-end border-t border-slate-200 pt-4">
          <Button type="submit" isLoading={busy} disabled={busy}>
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{busy ? "Saving..." : "Save Company Profile"}</span>
          </Button>
        </div>
      </form>
    </Card>
  );
}
