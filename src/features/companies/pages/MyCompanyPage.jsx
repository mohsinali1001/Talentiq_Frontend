import { Briefcase } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import CompanyProfileForm from "../components/CompanyProfileForm";
import { useMyCompanyQuery } from "../hooks/useCompanies";

export default function MyCompanyPage() {
  const myCompanyQuery = useMyCompanyQuery();

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Company Profile"
        description="Manage your organization's public profile displayed in the TalentIQ company directory."
        actions={
          <Link to="/app/recruiter/jobs">
            <Button variant="secondary">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Recruiter Jobs
            </Button>
          </Link>
        }
      />

      {myCompanyQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : myCompanyQuery.isError ? (
        <ErrorState
          error={myCompanyQuery.error}
          onRetry={myCompanyQuery.refetch}
        />
      ) : (
        <CompanyProfileForm company={myCompanyQuery.data} />
      )}
    </div>
  );
}
