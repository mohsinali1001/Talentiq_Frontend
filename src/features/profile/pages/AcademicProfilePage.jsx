import { useState } from "react";
import { GraduationCap } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import AcademicProfileForm from "../components/AcademicProfileForm";
import { useMyStudentProfileQuery } from "../hooks/useProfile";

export default function AcademicProfilePage() {
  const { data: studentProfile, isLoading, isError, error, refetch } =
    useMyStudentProfileQuery();
  const [isCreating, setIsCreating] = useState(false);

  const showEmptyState =
    !isLoading && !isError && !studentProfile && !isCreating;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Academic Profile"
        description="Maintain your academic metrics, practical work, and career readiness profile on a 0–10 CGPA scale."
      />

      {isLoading ? (
        <div className="space-y-6">
          <FormCardSkeleton rows={3} />
          <FormCardSkeleton rows={4} />
        </div>
      ) : isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : showEmptyState ? (
        <EmptyState
          icon={GraduationCap}
          title="No academic profile recorded yet"
          description="Complete your academic profile with your CGPA, marks, internships, projects, and readiness indicators."
          actionLabel="Complete academic profile"
          onAction={() => setIsCreating(true)}
        />
      ) : (
        <AcademicProfileForm
          studentProfile={studentProfile}
          onCancelCreate={() => setIsCreating(false)}
        />
      )}
    </div>
  );
}
