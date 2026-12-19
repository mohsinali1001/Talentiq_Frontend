import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import {
  JOB_TYPES,
  JOB_TYPE_LABELS,
  REMOTE_TYPES,
  REMOTE_TYPE_LABELS,
  formatJobTypeLabel,
  formatRemoteTypeLabel,
  formatSalaryRange,
} from "../../jobs/schemas/jobs.schema";
import {
  useCreateRecruiterJobMutation,
  useUpdateRecruiterJobMutation,
} from "../hooks/useRecruiter";
import {
  JOB_STATUSES,
  jobCreateFormSchema,
  jobUpdateFormSchema,
  toJobCreatePayload,
  toJobUpdatePayload,
} from "../schemas/recruiter.schema";
import JobDescriptionDraftPanel from "./JobDescriptionDraftPanel";

const INPUT_CLASSES =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-50";

export default function RecruiterJobForm({
  mode = "create",
  initialJob = null,
  defaultCompanyName = "",
}) {
  const isEdit = mode === "edit";
  const navigate = useNavigate();
  const toast = useToast();

  const createMutation = useCreateRecruiterJobMutation();
  const updateMutation = useUpdateRecruiterJobMutation(initialJob?.id);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(isEdit ? jobUpdateFormSchema : jobCreateFormSchema),
    values: isEdit
      ? {
          title: initialJob?.title ?? "",
          description: initialJob?.description ?? "",
          skills_text: Array.isArray(initialJob?.required_skills)
            ? initialJob.required_skills.join(", ")
            : "",
          location: initialJob?.location ?? "Remote",
          status: initialJob?.status ?? "active",
        }
      : {
          title: "",
          company_name: defaultCompanyName || "",
          description: "",
          skills_text: "",
          location: "Remote",
          job_type: "full_time",
          remote_type: "hybrid",
          min_salary: "",
          max_salary: "",
        },
  });

  const watchedTitle = useWatch({ control, name: "title" }) ?? "";
  const watchedCompany = useWatch({ control, name: "company_name" }) ?? "";
  const watchedSkills = useWatch({ control, name: "skills_text" }) ?? "";
  const watchedRemote = useWatch({ control, name: "remote_type" }) ?? "hybrid";
  const watchedDescription = useWatch({ control, name: "description" }) ?? "";

  const busy =
    isSubmitting || createMutation.isPending || updateMutation.isPending;

  async function onSubmit(values) {
    setServerError("");
    try {
      if (isEdit) {
        const payload = toJobUpdatePayload(values);
        const updated = await updateMutation.mutateAsync(payload);
        toast.success("Job listing updated.");
        navigate(`/app/recruiter/jobs/${encodeURIComponent(updated?.id || initialJob.id)}/applicants`);
      } else {
        const payload = toJobCreatePayload(values);
        const created = await createMutation.mutateAsync(payload);
        toast.success("Job listing published.");
        if (created?.id) {
          navigate(`/app/recruiter/jobs/${encodeURIComponent(created.id)}/applicants`);
        } else {
          navigate("/app/recruiter/jobs");
        }
      }
    } catch (err) {
      const mapped = applyServerValidationErrors(err, setError, [
        "title",
        "company_name",
        "description",
        "required_skills",
        "location",
        "job_type",
        "remote_type",
        "min_salary",
        "max_salary",
        "status",
      ]);
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to save job listing.";
      if (!mapped) {
        setServerError(message);
      } else {
        setServerError(message);
      }
      toast.error(message);
    }
  }

  return (
    <div className="space-y-6">
      <JobDescriptionDraftPanel
        titleValue={watchedTitle}
        companyNameValue={isEdit ? initialJob?.company_name || "" : watchedCompany}
        skillsTextValue={watchedSkills}
        remoteTypeValue={
          isEdit
            ? formatRemoteTypeLabel(initialJob?.remote_type) || "Hybrid"
            : REMOTE_TYPE_LABELS[watchedRemote] || "Hybrid"
        }
        onApplyDraft={(draftText) => {
          setValue("description", draftText, {
            shouldDirty: true,
            shouldValidate: true,
          });
          toast.info("Draft copied into description field. Review before saving.");
        }}
      />

      <Card className="p-6">
        {serverError && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {serverError}
          </div>
        )}

        {isEdit && initialJob && (
          <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">
              Read-only Job Attributes (not modifiable in backend{" "}
              <code className="font-mono">JobUpdateRequest</code>)
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              <span>Company: {initialJob.company_name}</span>
              <span>Type: {formatJobTypeLabel(initialJob.job_type)}</span>
              <span>Arrangement: {formatRemoteTypeLabel(initialJob.remote_type)}</span>
              <span>
                Salary:{" "}
                {formatSalaryRange(initialJob.min_salary, initialJob.max_salary) ||
                  "Not specified"}
              </span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="title"
              label="Job Title"
              required
              helperText="2–150 characters."
              error={errors.title?.message}
            >
              <input
                id="title"
                type="text"
                disabled={busy}
                placeholder="e.g., Junior Python Backend Engineer"
                className={INPUT_CLASSES}
                {...register("title")}
              />
            </FormField>

            {!isEdit ? (
              <FormField
                id="company_name"
                label="Company Name"
                required
                helperText="2–120 characters."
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
            ) : (
              <FormField
                id="status"
                label="Job Status"
                required
                helperText="Pausing or closing hides the job from public active listings."
                error={errors.status?.message}
              >
                <select
                  id="status"
                  disabled={busy}
                  className={INPUT_CLASSES}
                  {...register("status")}
                >
                  {JOB_STATUSES.map((statusOption) => (
                    <option key={statusOption} value={statusOption}>
                      {statusOption[0].toUpperCase() + statusOption.slice(1)}
                    </option>
                  ))}
                </select>
              </FormField>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <FormField
              id="location"
              label="Location"
              required
              helperText="Default: Remote (max 120 chars)."
              error={errors.location?.message}
            >
              <input
                id="location"
                type="text"
                disabled={busy}
                placeholder="Remote"
                className={INPUT_CLASSES}
                {...register("location")}
              />
            </FormField>

            {!isEdit && (
              <>
                <FormField
                  id="job_type"
                  label="Job Type"
                  required
                  error={errors.job_type?.message}
                >
                  <select
                    id="job_type"
                    disabled={busy}
                    className={INPUT_CLASSES}
                    {...register("job_type")}
                  >
                    {JOB_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {JOB_TYPE_LABELS[type]}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  id="remote_type"
                  label="Work Arrangement"
                  required
                  error={errors.remote_type?.message}
                >
                  <select
                    id="remote_type"
                    disabled={busy}
                    className={INPUT_CLASSES}
                    {...register("remote_type")}
                  >
                    {REMOTE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {REMOTE_TYPE_LABELS[type]}
                      </option>
                    ))}
                  </select>
                </FormField>
              </>
            )}
          </div>

          {!isEdit && (
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                id="min_salary"
                label="Minimum Salary (optional)"
                helperText="Whole number >= 0."
                error={errors.min_salary?.message}
              >
                <input
                  id="min_salary"
                  type="number"
                  min={0}
                  step={1}
                  disabled={busy}
                  placeholder="e.g., 60000"
                  className={INPUT_CLASSES}
                  {...register("min_salary")}
                />
              </FormField>

              <FormField
                id="max_salary"
                label="Maximum Salary (optional)"
                helperText="Must be >= minimum salary if both are provided."
                error={errors.max_salary?.message}
              >
                <input
                  id="max_salary"
                  type="number"
                  min={0}
                  step={1}
                  disabled={busy}
                  placeholder="e.g., 90000"
                  className={INPUT_CLASSES}
                  {...register("max_salary")}
                />
              </FormField>
            </div>
          )}

          <FormField
            id="skills_text"
            label="Required Skills"
            helperText="Comma- or newline-separated skill names (normalized lowercase by the backend)."
            error={errors.skills_text?.message || errors.required_skills?.message}
          >
            <input
              id="skills_text"
              type="text"
              disabled={busy}
              placeholder="e.g., Python, FastAPI, PostgreSQL, React"
              className={INPUT_CLASSES}
              {...register("skills_text")}
            />
          </FormField>

          <FormField
            id="description"
            label="Job Description"
            required
            helperText="20–30,000 characters."
            error={errors.description?.message}
          >
            <textarea
              id="description"
              rows={9}
              maxLength={30000}
              disabled={busy}
              placeholder="Describe role responsibilities, required qualifications, and evaluation criteria..."
              className={INPUT_CLASSES}
              {...register("description")}
            />
            <p className="mt-1 text-right text-xs text-slate-500">
              {watchedDescription.length.toLocaleString()} / 30,000 characters
            </p>
          </FormField>

          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-4">
            <Button
              type="button"
              variant="secondary"
              disabled={busy}
              onClick={() => navigate("/app/recruiter/jobs")}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={busy} disabled={busy}>
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>
                {busy
                  ? "Saving..."
                  : isEdit
                    ? "Save Changes"
                    : "Publish Job Listing"}
              </span>
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
