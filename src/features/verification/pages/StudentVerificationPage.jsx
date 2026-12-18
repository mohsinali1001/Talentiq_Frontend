import { BadgeCheck } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import VerificationRequestForm from "../components/VerificationRequestForm";
import VerificationStatusCard from "../components/VerificationStatusCard";
import { useMyVerificationQuery } from "../hooks/useVerification";

export default function StudentVerificationPage() {
  const { data: verification, isLoading, isError, error, refetch } =
    useMyVerificationQuery();

  const isApproved = verification?.status === "approved";

  return (
    <div className="space-y-6">
      <PageHeader
        title="University Verification"
        description="Verify your university enrollment and academic standing with an authorized placement officer."
      />

      {isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : (
        <div className="space-y-6">
          {verification ? (
            <VerificationStatusCard verification={verification} />
          ) : (
            <EmptyState
              icon={BadgeCheck}
              title="No verification request submitted yet"
              description="Submit your university details below to request academic verification."
            />
          )}

          {!isApproved && (
            <VerificationRequestForm existingVerification={verification} />
          )}
        </div>
      )}
    </div>
  );
}
