import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { formatDateTime } from "../../../lib/utils/formatters";
import { useUpdateMyStudentProfileMutation } from "../hooks/useProfile";
import { academicProfileSchema } from "../schemas/profile.schema";

const ACADEMIC_FIELDS = [
  "cgpa",
  "ssc_marks",
  "hsc_marks",
  "internships",
  "projects",
  "certifications",
  "aptitude_score",
  "soft_skills_rating",
  "extracurricular_activities",
  "placement_training",
];

function toFormValues(studentProfile) {
  if (!studentProfile) {
    return {
      cgpa: "",
      ssc_marks: "",
      hsc_marks: "",
      internships: "",
      projects: "",
      certifications: "",
      aptitude_score: "",
      soft_skills_rating: "",
      extracurricular_activities: "",
      placement_training: "",
    };
  }

  return {
    cgpa: studentProfile.cgpa ?? "",
    ssc_marks: studentProfile.ssc_marks ?? "",
    hsc_marks: studentProfile.hsc_marks ?? "",
    internships: studentProfile.internships ?? "",
    projects: studentProfile.projects ?? "",
    certifications: studentProfile.certifications ?? "",
    aptitude_score: studentProfile.aptitude_score ?? "",
    soft_skills_rating: studentProfile.soft_skills_rating ?? "",
    extracurricular_activities: studentProfile.extracurricular_activities ?? "",
    placement_training: studentProfile.placement_training ?? "",
  };
}

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function AcademicProfileForm({ studentProfile, onCancelCreate }) {
  const toast = useToast();
  const upsertMutation = useUpdateMyStudentProfileMutation();
  const [serverError, setServerError] = useState("");
  const isNew = !studentProfile;

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(academicProfileSchema),
    defaultValues: toFormValues(studentProfile),
  });

  useEffect(() => {
    reset(toFormValues(studentProfile));
  }, [studentProfile, reset]);

  async function onSubmit(values) {
    setServerError("");

    try {
      await upsertMutation.mutateAsync(values);
      toast.success(
        isNew ? "Academic profile created" : "Academic profile updated",
        "Your academic metrics and readiness details have been saved.",
      );
    } catch (error) {
      const message = applyServerValidationErrors(
        error,
        setError,
        ACADEMIC_FIELDS,
      );
      setServerError(message);
    }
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

      {/* Academic Performance */}
      <Card className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Academic performance
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter your cumulative GPA on a 0–10 scale along with secondary
              and higher-secondary marks.
            </p>
          </div>
          {studentProfile?.updated_at && (
            <span className="text-xs text-slate-500">
              Last saved {formatDateTime(studentProfile.updated_at)}
            </span>
          )}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <FormField
            id="cgpa"
            label="CGPA (0–10 scale)"
            required
            helperText="Decimal value between 0.00 and 10.00"
            error={errors.cgpa?.message}
          >
            <input
              id="cgpa"
              type="number"
              step="0.01"
              min={0}
              max={10}
              placeholder="e.g. 8.45"
              {...register("cgpa")}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField
            id="ssc_marks"
            label="SSC marks (%)"
            required
            helperText="Whole number from 0 to 100"
            error={errors.ssc_marks?.message}
          >
            <input
              id="ssc_marks"
              type="number"
              step="1"
              min={0}
              max={100}
              placeholder="e.g. 85"
              {...register("ssc_marks")}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField
            id="hsc_marks"
            label="HSC marks (%)"
            required
            helperText="Whole number from 0 to 100"
            error={errors.hsc_marks?.message}
          >
            <input
              id="hsc_marks"
              type="number"
              step="1"
              min={0}
              max={100}
              placeholder="e.g. 82"
              {...register("hsc_marks")}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>
      </Card>

      {/* Experience and Practical Work */}
      <Card className="p-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Experience and practical work
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Summarize the practical experience you have completed during your
            program.
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <FormField
            id="internships"
            label="Internships"
            required
            helperText="Whole number from 0 to 10"
            error={errors.internships?.message}
          >
            <input
              id="internships"
              type="number"
              step="1"
              min={0}
              max={10}
              placeholder="0"
              {...register("internships")}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField
            id="projects"
            label="Projects"
            required
            helperText="Whole number from 0 to 20"
            error={errors.projects?.message}
          >
            <input
              id="projects"
              type="number"
              step="1"
              min={0}
              max={20}
              placeholder="0"
              {...register("projects")}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField
            id="certifications"
            label="Certifications & workshops"
            required
            helperText="Whole number from 0 to 20"
            error={errors.certifications?.message}
          >
            <input
              id="certifications"
              type="number"
              step="1"
              min={0}
              max={20}
              placeholder="0"
              {...register("certifications")}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>
      </Card>

      {/* Career Readiness */}
      <Card className="p-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Career readiness
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Provide your aptitude score, soft-skills rating, and campus
            training participation.
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <FormField
            id="aptitude_score"
            label="Aptitude score"
            required
            helperText="Whole number from 0 to 100"
            error={errors.aptitude_score?.message}
          >
            <input
              id="aptitude_score"
              type="number"
              step="1"
              min={0}
              max={100}
              placeholder="e.g. 78"
              {...register("aptitude_score")}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField
            id="soft_skills_rating"
            label="Soft skills rating (0–5)"
            required
            helperText="Decimal value between 0.0 and 5.0"
            error={errors.soft_skills_rating?.message}
          >
            <input
              id="soft_skills_rating"
              type="number"
              step="0.1"
              min={0}
              max={5}
              placeholder="e.g. 4.2"
              {...register("soft_skills_rating")}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField
            id="extracurricular_activities"
            label="Extracurricular activities"
            required
            error={errors.extracurricular_activities?.message}
          >
            <select
              id="extracurricular_activities"
              {...register("extracurricular_activities")}
              className={INPUT_CLASS}
            >
              <option value="">Select Yes or No</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </FormField>

          <FormField
            id="placement_training"
            label="Placement training"
            required
            error={errors.placement_training?.message}
          >
            <select
              id="placement_training"
              {...register("placement_training")}
              className={INPUT_CLASS}
            >
              <option value="">Select Yes or No</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </FormField>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
          {isNew && onCancelCreate && (
            <Button
              type="button"
              variant="secondary"
              disabled={upsertMutation.isPending}
              onClick={onCancelCreate}
            >
              Cancel
            </Button>
          )}
          {!isNew && (
            <Button
              type="button"
              variant="secondary"
              disabled={!isDirty || upsertMutation.isPending}
              onClick={() => {
                setServerError("");
                reset(toFormValues(studentProfile));
              }}
            >
              Reset
            </Button>
          )}
          <Button
            type="submit"
            isLoading={upsertMutation.isPending}
            disabled={!isNew && !isDirty}
          >
            {upsertMutation.isPending
              ? "Saving..."
              : isNew
                ? "Create academic profile"
                : "Save academic profile"}
          </Button>
        </div>
      </Card>
    </form>
  );
}
