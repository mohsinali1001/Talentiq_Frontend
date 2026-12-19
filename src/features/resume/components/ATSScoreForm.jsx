import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BarChart3, RotateCcw } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { LoadingOverlay } from "../../../components/ui/Loader";
import FormField from "../../../components/ui/FormField";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { useScoreResumeMutation } from "../hooks/useResume";
import {
  atsScoreFormSchema,
  parseSkillsInput,
} from "../schemas/resume.schema";

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function ATSScoreForm({ initialResumeText = "", onResult }) {
  const toast = useToast();
  const scoreMutation = useScoreResumeMutation();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(atsScoreFormSchema),
    defaultValues: {
      resume_text: initialResumeText,
      job_title: "",
      job_description: "",
      required_skills_input: "",
    },
  });

  useEffect(() => {
    if (initialResumeText) {
      setValue("resume_text", initialResumeText);
    }
  }, [initialResumeText, setValue]);

  const watchedResume = useWatch({ control, name: "resume_text" }) || "";
  const watchedDesc = useWatch({ control, name: "job_description" }) || "";
  const resumeLength = watchedResume.length;
  const descLength = watchedDesc.length;

  async function onSubmit(values) {
    setServerError("");

    const payload = {
      resume_text: values.resume_text,
      job_title: values.job_title.trim(),
      job_description: values.job_description,
      required_skills: parseSkillsInput(values.required_skills_input),
    };

    try {
      const result = await scoreMutation.mutateAsync(payload);
      onResult(result);
      toast.success(
        "ATS analysis complete",
        `Overall score: ${result.overall_score}`,
      );
    } catch (error) {
      const message = applyServerValidationErrors(error, setError, [
        "resume_text",
        "job_title",
        "job_description",
      ]);
      setServerError(message);
    }
  }

  function handleReset() {
    setServerError("");
    reset({
      resume_text: "",
      job_title: "",
      job_description: "",
      required_skills_input: "",
    });
    onResult(null);
  }

  return (
    <LoadingOverlay active={scoreMutation.isPending} label="Scoring your resume">
      <Card className="p-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Resume & job details
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Paste or edit your resume text and enter the target job details to run
            ATS scoring.
          </p>
        </div>

        {serverError && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-5" noValidate>
          <FormField
            id="ats-resume-text"
            label="Resume text"
            required
            helperText={`${resumeLength.toLocaleString()} / 100,000 characters (minimum 30)`}
            error={errors.resume_text?.message}
          >
            <textarea
              id="ats-resume-text"
              rows={7}
              disabled={scoreMutation.isPending}
              placeholder="Paste your resume text here..."
              {...register("resume_text")}
              className={INPUT_CLASS}
            />
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="ats-job-title"
              label="Job title"
              required
              helperText="2 to 150 characters"
              error={errors.job_title?.message}
            >
              <input
                id="ats-job-title"
                type="text"
                maxLength={150}
                disabled={scoreMutation.isPending}
                placeholder="e.g. Backend Python Developer"
                {...register("job_title")}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField
              id="ats-required-skills"
              label="Required skills (optional)"
              helperText="Separate multiple skills with commas or new lines"
              error={errors.required_skills_input?.message}
            >
              <input
                id="ats-required-skills"
                type="text"
                disabled={scoreMutation.isPending}
                placeholder="e.g. Python, FastAPI, PostgreSQL, Docker"
                {...register("required_skills_input")}
                className={INPUT_CLASS}
              />
            </FormField>
          </div>

          <FormField
            id="ats-job-description"
            label="Job description"
            required
            helperText={`${descLength.toLocaleString()} / 30,000 characters (minimum 20)`}
            error={errors.job_description?.message}
          >
            <textarea
              id="ats-job-description"
              rows={6}
              disabled={scoreMutation.isPending}
              placeholder="Paste the job description..."
              {...register("job_description")}
              className={INPUT_CLASS}
            />
          </FormField>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <Button
              type="button"
              variant="secondary"
              disabled={scoreMutation.isPending}
              onClick={handleReset}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Clear form
            </Button>
            <Button type="submit" isLoading={scoreMutation.isPending}>
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
              {scoreMutation.isPending ? "Scoring resume..." : "Calculate ATS score"}
            </Button>
          </div>
        </form>
      </Card>
    </LoadingOverlay>
  );
}
