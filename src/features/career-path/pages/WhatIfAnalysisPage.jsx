import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import { useToast } from "../../../app/providers/toastContext";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { useMyStudentProfileQuery } from "../../profile/hooks/useProfile";
import WhatIfComparisonResult from "../components/WhatIfComparisonResult";
import WhatIfFieldsGrid from "../components/WhatIfFieldsGrid";
import { usePlacementWhatIfMutation } from "../hooks/useCareerPath";
import { placementWhatIfSchema } from "../schemas/careerPath.schema";

function emptyPlacementValues() {
  return {
    cgpa: "",
    internships: "",
    projects: "",
    certifications: "",
    aptitude_score: "",
    soft_skills_rating: "",
    extracurricular_activities: "",
    placement_training: "",
    ssc_marks: "",
    hsc_marks: "",
  };
}

function mapStudentProfileToInputs(studentProfile) {
  if (!studentProfile) return emptyPlacementValues();
  return {
    cgpa: studentProfile.cgpa ?? "",
    internships: studentProfile.internships ?? "",
    projects: studentProfile.projects ?? "",
    certifications: studentProfile.certifications ?? "",
    aptitude_score: studentProfile.aptitude_score ?? "",
    soft_skills_rating: studentProfile.soft_skills_rating ?? "",
    extracurricular_activities: studentProfile.extracurricular_activities ?? "",
    placement_training: studentProfile.placement_training ?? "",
    ssc_marks: studentProfile.ssc_marks ?? "",
    hsc_marks: studentProfile.hsc_marks ?? "",
  };
}

export default function WhatIfAnalysisPage() {
  const { role } = useAuth();
  const toast = useToast();
  const isStudent = role === "student";

  const studentProfileQuery = useMyStudentProfileQuery({
    enabled: isStudent,
  });
  const whatIfMutation = usePlacementWhatIfMutation();

  const [serverError, setServerError] = useState("");
  const [comparison, setComparison] = useState(null);
  const initializedFromProfile = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(placementWhatIfSchema),
    defaultValues: {
      baseline: emptyPlacementValues(),
      simulated: emptyPlacementValues(),
    },
  });

  useEffect(() => {
    if (
      isStudent &&
      studentProfileQuery.data &&
      !initializedFromProfile.current
    ) {
      const initial = mapStudentProfileToInputs(studentProfileQuery.data);
      reset({
        baseline: { ...initial },
        simulated: { ...initial },
      });
      initializedFromProfile.current = true;
    }
  }, [isStudent, studentProfileQuery.data, reset]);

  function handleResetSimulated() {
    setServerError("");
    const currentBaseline = getValues("baseline");
    setValue("simulated", { ...currentBaseline }, { shouldValidate: false });
    setComparison(null);
  }

  async function onSubmit(values) {
    setServerError("");

    try {
      const result = await whatIfMutation.mutateAsync({
        baseline: values.baseline,
        simulated: values.simulated,
      });
      setComparison(result);
      toast.success(
        "What-if simulation complete",
        "Baseline and hypothetical results are shown below.",
      );
    } catch (error) {
      const message = applyServerValidationErrors(error, setError);
      setServerError(message);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Placement What-If Analysis"
        description="Compare your baseline metrics against hypothetical improvements without altering your saved academic profile."
      />

      {isStudent && studentProfileQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
          {isStudent && !studentProfileQuery.data && !studentProfileQuery.isError && (
            <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
              No saved academic profile was found. Enter baseline and simulated
              values manually below to run a what-if comparison.
            </div>
          )}

          {serverError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {serverError}
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <div className="border-b border-slate-200 pb-4">
                <h2 className="text-base font-semibold text-slate-900">
                  Baseline inputs
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {isStudent && studentProfileQuery.data
                    ? "Initialized as a local copy of your saved academic profile."
                    : "Current reference metrics for the baseline prediction."}
                </p>
              </div>
              <div className="mt-5">
                <WhatIfFieldsGrid
                  prefix="baseline"
                  register={register}
                  errors={errors}
                />
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Simulated inputs
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Adjust hypothetical metrics to compare against the baseline.
                  </p>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  disabled={whatIfMutation.isPending}
                  onClick={handleResetSimulated}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset to baseline
                </Button>
              </div>
              <div className="mt-5">
                <WhatIfFieldsGrid
                  prefix="simulated"
                  register={register}
                  errors={errors}
                />
              </div>
            </Card>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-6 py-4">
            <p className="text-xs text-slate-500">
              Simulation runs never overwrite your saved academic profile.
            </p>
            <Button type="submit" isLoading={whatIfMutation.isPending}>
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              {whatIfMutation.isPending
                ? "Running simulation..."
                : "Run what-if simulation"}
            </Button>
          </div>
        </form>
      )}

      <WhatIfComparisonResult comparison={comparison} />
    </div>
  );
}
