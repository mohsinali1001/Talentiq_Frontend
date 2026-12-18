import { useAuth } from "../../../app/providers/AuthProvider";
import {
  useMyStudentProfileQuery,
} from "../../profile/hooks/useProfile";
import { useMySkillsQuery } from "../../skills/hooks/useSkills";
import { useMyVerificationQuery } from "../../verification/hooks/useVerification";
import CareerPreparationOverview from "../components/CareerPreparationOverview";
import NextActionsSection from "../components/NextActionsSection";
import ProfileCompletionCard from "../components/ProfileCompletionCard";
import ReadinessOverview from "../components/ReadinessOverview";
import StudentWelcomeSection from "../components/StudentWelcomeSection";
import { useCareerReadinessQuery } from "../hooks/useDashboard";

export default function StudentDashboardView() {
  const { profile, role } = useAuth();
  const readinessQuery = useCareerReadinessQuery();
  const studentProfileQuery = useMyStudentProfileQuery();
  const mySkillsQuery = useMySkillsQuery();
  const verificationQuery = useMyVerificationQuery();

  const checklistLoading =
    studentProfileQuery.isLoading ||
    mySkillsQuery.isLoading ||
    verificationQuery.isLoading;

  return (
    <div className="space-y-6">
      <StudentWelcomeSection profile={profile} role={role} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ReadinessOverview
            readiness={readinessQuery.data}
            isLoading={readinessQuery.isLoading}
            isError={readinessQuery.isError}
            error={readinessQuery.error}
            onRetry={readinessQuery.refetch}
          />
        </div>

        <ProfileCompletionCard
          profile={profile}
          studentProfile={studentProfileQuery.data}
          skills={mySkillsQuery.data}
          verification={verificationQuery.data}
          isLoading={checklistLoading}
        />
      </div>

      <NextActionsSection
        profile={profile}
        studentProfile={studentProfileQuery.data}
        skills={mySkillsQuery.data}
        verification={verificationQuery.data}
        readiness={readinessQuery.data}
      />

      <CareerPreparationOverview />
    </div>
  );
}
