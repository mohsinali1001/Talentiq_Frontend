import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Lock, Send } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import { formatDateTime } from "../../../lib/utils/formatters";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { useApplyToJobMutation } from "../hooks/useJobs";
import {
  jobApplyFormSchema,
  toJobApplyPayload,
} from "../schemas/jobs.schema";
import JobApplicationStatus from "./JobApplicationStatus";

const TEXTAREA_CLASSES =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-50";

export default function JobApplicationForm({
  job,
  existingApplication = null,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { isAuthenticated, role } = useAuth();
  const applyMutation = useApplyToJobMutation(job?.id);

  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(jobApplyFormSchema),
    defaultValues: {
      resume_text: "",
      cover_letter: "",
    },
  });

  const resumeTextValue = useWatch({ control, name: "resume_text" }) ?? "";
  const coverLetterValue = useWatch({ control, name: "cover_letter" }) ?? "";

  const activeApplication = submittedRecord || existingApplication;
  const canApplyRole = role === "student" || role === "admin";
  const busy = isSubmitting || applyMutation.isPending;

  if (!job) return null;

  if (!isAuthenticated) {
    return (
      <Card id="apply-section" className="p-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Sign in to apply for this position
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Applications require an authenticated student account. Sign in
                to submit your resume text and track application status.
              </p>
            </div>
          </div>

          <Button
            type="button"
            onClick={() => navigate("/login", { state: { from: location } })}
          >
            Sign in to Apply
          </Button>
        </div>
      </Card>
    );
  }

  if (!canApplyRole) {
    return (
      <Card id="apply-section" className="p-6">
        <h2 className="text-base font-semibold text-slate-900">
          Student Application
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Submitting job applications is restricted to student and admin
          accounts.
        </p>
      </Card>
    );
  }

  if (activeApplication) {
    return (
      <Card id="apply-section" className="border-emerald-200 bg-emerald-50/40 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Application Recorded
              </h2>
              <p className="mt-0.5 text-sm text-slate-600">
                Your application for{" "}
                <span className="font-medium text-slate-900">{job.title}</span>{" "}
                at{" "}
                <span className="font-medium text-slate-900">
                  {job.company_name}
                </span>{" "}
                has been submitted.
              </p>
              {activeApplication.created_at && (
                <p className="mt-1 text-xs text-slate-500">
                  Submitted {formatDateTime(activeApplication.created_at)}
                </p>
              )}
            </div>
          </div>

          <Link to="/app/jobs/applications">
            <Button variant="secondary" size="sm">
              View My Applications
            </Button>
          </Link>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
          <JobApplicationStatus
            status={activeApplication.status}
            showProgress={false}
          />
          {typeof activeApplication.ai_score === "number" && (
            <p className="mt-3 text-xs font-medium text-slate-700">
              Initial Resume Match Score:{" "}
              <span className="font-semibold text-slate-900">
                {activeApplication.ai_score}%
              </span>
            </p>
          )}
        </div>
      </Card>
    );
  }

  if (job.status !== "active") {
    return (
      <Card id="apply-section" className="p-6">
        <h2 className="text-base font-semibold text-slate-900">
          Applications Closed
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          This job listing is currently marked as{" "}
          <span className="font-medium text-slate-900">{job.status}</span> and
          is not accepting new applications.
        </p>
      </Card>
    );
  }

  async function onSubmit(values) {
    setServerError("");
    try {
      const payload = toJobApplyPayload(values);
      const created = await applyMutation.mutateAsync(payload);
      setSubmittedRecord(created);
      toast.success("Application submitted successfully.");
    } catch (err) {
      const mapped = applyServerValidationErrors(err, setError, [
        "resume_text",
        "cover_letter",
      ]);
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to submit your application.";
      if (!mapped) {
        setServerError(message);
      } else {
        setServerError(message);
      }
      toast.error(message);
    }
  }

  return (
    <Card id="apply-section" className="p-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Apply for {job.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Submitting to <span className="font-medium">{job.company_name}</span>.
          Paste your resume text below (file uploads are not used by this
          endpoint).
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-5 space-y-5"
        noValidate
      >
        <FormField
          id="resume_text"
          label="Resume Text"
          required
          helperText="Paste your full resume content (30 to 100,000 characters). You can also parse a PDF in Resume Studio first."
          error={errors.resume_text?.message}
        >
          <textarea
            id="resume_text"
            rows={8}
            maxLength={100000}
            disabled={busy}
            placeholder="Paste your resume summary, experience, projects, education, and skills..."
            className={TEXTAREA_CLASSES}
            {...register("resume_text")}
          />
          <p className="mt-1 text-right text-xs text-slate-500">
            {resumeTextValue.length.toLocaleString()} / 100,000 characters
          </p>
        </FormField>

        <FormField
          id="cover_letter"
          label="Cover Letter (optional)"
          helperText="Optional note to the hiring team (up to 5,000 characters)."
          error={errors.cover_letter?.message}
        >
          <textarea
            id="cover_letter"
            rows={4}
            maxLength={5000}
            disabled={busy}
            placeholder="Explain why you are a strong fit for this role..."
            className={TEXTAREA_CLASSES}
            {...register("cover_letter")}
          />
          <p className="mt-1 text-right text-xs text-slate-500">
            {coverLetterValue.length.toLocaleString()} / 5,000 characters
          </p>
        </FormField>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <p className="text-xs text-slate-500">
            Review your text carefully. You can only apply once per job listing.
          </p>

          <Button type="submit" isLoading={busy} disabled={busy}>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{busy ? "Submitting..." : "Submit Application"}</span>
          </Button>
        </div>
      </form>
    </Card>
  );
}
