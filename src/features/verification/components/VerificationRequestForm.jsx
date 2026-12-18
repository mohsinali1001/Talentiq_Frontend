import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { useSubmitVerificationMutation } from "../hooks/useVerification";
import { verificationSubmitSchema } from "../schemas/verification.schema";

const VERIFICATION_FIELDS = [
  "university_name",
  "degree",
  "student_id_number",
  "batch_year",
  "cgpa",
];

function toFormValues(verification) {
  if (!verification) {
    return {
      university_name: "",
      degree: "",
      student_id_number: "",
      batch_year: "",
      cgpa: "",
    };
  }

  return {
    university_name: verification.university_name ?? "",
    degree: verification.degree ?? "",
    student_id_number: verification.student_id_number ?? "",
    batch_year: verification.batch_year ?? "",
    cgpa: verification.cgpa ?? "",
  };
}

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function VerificationRequestForm({ existingVerification }) {
  const toast = useToast();
  const submitMutation = useSubmitVerificationMutation();
  const [serverError, setServerError] = useState("");
  const [conflictError, setConflictError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(verificationSubmitSchema),
    defaultValues: toFormValues(existingVerification),
  });

  useEffect(() => {
    reset(toFormValues(existingVerification));
  }, [existingVerification, reset]);

  async function onSubmit(values) {
    setServerError("");
    setConflictError("");

    try {
      await submitMutation.mutateAsync({
        university_name: values.university_name.trim(),
        degree: values.degree.trim(),
        student_id_number: values.student_id_number.trim(),
        batch_year: values.batch_year,
        cgpa: values.cgpa,
      });

      toast.success(
        "Verification request submitted",
        "Your university details have been submitted for review.",
      );
    } catch (error) {
      const status = error?.normalized?.status;
      if (status === 409) {
        setConflictError(
          error.normalized?.message ||
            "Your academic profile is already verified.",
        );
        return;
      }

      const message = applyServerValidationErrors(
        error,
        setError,
        VERIFICATION_FIELDS,
      );
      setServerError(message);
    }
  }

  const isResubmission = Boolean(existingVerification);

  return (
    <Card className="p-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          {isResubmission
            ? "Update verification request"
            : "Submit university verification request"}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Provide your official university enrollment details for placement
          officer verification.
        </p>
      </div>

      {conflictError && (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          <p className="font-semibold">Already verified</p>
          <p className="mt-0.5">{conflictError}</p>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="university_name"
            label="University name"
            required
            helperText="2 to 150 characters"
            error={errors.university_name?.message}
          >
            <input
              id="university_name"
              type="text"
              maxLength={150}
              placeholder="e.g. National University of Sciences"
              {...register("university_name")}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField
            id="degree"
            label="Degree program"
            required
            helperText="2 to 120 characters"
            error={errors.degree?.message}
          >
            <input
              id="degree"
              type="text"
              maxLength={120}
              placeholder="e.g. B.S. Computer Science"
              {...register("degree")}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField
            id="student_id_number"
            label="Student ID number"
            required
            helperText="2 to 60 characters"
            error={errors.student_id_number?.message}
          >
            <input
              id="student_id_number"
              type="text"
              maxLength={60}
              placeholder="e.g. CS-2026-0412"
              {...register("student_id_number")}
              className={INPUT_CLASS}
            />
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="batch_year"
              label="Batch year"
              required
              helperText="2010 to 2035"
              error={errors.batch_year?.message}
            >
              <input
                id="batch_year"
                type="number"
                step="1"
                min={2010}
                max={2035}
                placeholder="e.g. 2026"
                {...register("batch_year")}
                className={INPUT_CLASS}
              />
            </FormField>

            <FormField
              id="cgpa"
              label="CGPA (0–10 scale)"
              required
              helperText="0.00 to 10.00"
              error={errors.cgpa?.message}
            >
              <input
                id="cgpa"
                type="number"
                step="0.01"
                min={0}
                max={10}
                placeholder="e.g. 8.50"
                {...register("cgpa")}
                className={INPUT_CLASS}
              />
            </FormField>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-5">
          <Button
            type="submit"
            isLoading={submitMutation.isPending}
          >
            {submitMutation.isPending
              ? "Submitting..."
              : isResubmission
                ? "Resubmit verification request"
                : "Submit verification request"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
