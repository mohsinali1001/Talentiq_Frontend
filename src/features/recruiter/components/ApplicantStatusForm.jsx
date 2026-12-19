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
import {
  APPLICATION_STATUSES,
  APPLICATION_STATUS_META,
} from "../../jobs/schemas/jobs.schema";
import { useUpdateApplicationStatusMutation } from "../hooks/useRecruiter";
import {
  applicationStatusFormSchema,
  toApplicationStatusPayload,
} from "../schemas/recruiter.schema";

const INPUT_CLASSES =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-50";

export default function ApplicantStatusForm({ jobId, application }) {
  const toast = useToast();
  const updateMutation = useUpdateApplicationStatusMutation(jobId);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(applicationStatusFormSchema),
    values: {
      status: application?.status ?? "applied",
      recruiter_notes: application?.recruiter_notes ?? "",
    },
  });

  const notesValue = useWatch({ control, name: "recruiter_notes" }) ?? "";
  const busy = isSubmitting || updateMutation.isPending;

  async function onSubmit(values) {
    if (!application?.id) return;
    setServerError("");

    try {
      const payload = toApplicationStatusPayload(values);
      await updateMutation.mutateAsync({
        applicationId: application.id,
        payload,
      });
      toast.success("Application status updated and student notified.");
    } catch (err) {
      const mapped = applyServerValidationErrors(err, setError, [
        "status",
        "recruiter_notes",
      ]);
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to update application status.";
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
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Update Application Decision & Notes
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Updating the status records the decision and sends a notification to
          the candidate.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-4 space-y-4"
        noValidate
      >
        <FormField
          id="status"
          label="Application Status"
          required
          error={errors.status?.message}
        >
          <select
            id="status"
            disabled={busy}
            className={INPUT_CLASSES}
            {...register("status")}
          >
            {APPLICATION_STATUSES.map((statusOption) => (
              <option key={statusOption} value={statusOption}>
                {APPLICATION_STATUS_META[statusOption]?.label || statusOption}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="recruiter_notes"
          label="Recruiter Notes (optional)"
          helperText="Internal review notes (up to 5,000 characters)."
          error={errors.recruiter_notes?.message}
        >
          <textarea
            id="recruiter_notes"
            rows={4}
            maxLength={5000}
            disabled={busy}
            placeholder="Record interview observations or review notes..."
            className={INPUT_CLASSES}
            {...register("recruiter_notes")}
          />
          <p className="mt-1 text-right text-xs text-slate-500">
            {notesValue.length.toLocaleString()} / 5,000 characters
          </p>
        </FormField>

        <div className="flex justify-end pt-2">
          <Button type="submit" isLoading={busy} disabled={busy}>
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{busy ? "Updating..." : "Save Status Update"}</span>
          </Button>
        </div>
      </form>
    </Card>
  );
}
