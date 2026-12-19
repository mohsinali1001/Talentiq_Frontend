import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import { useMyCompanyQuery } from "../../companies/hooks/useCompanies";
import RecruiterJobForm from "../components/RecruiterJobForm";

export default function RecruiterJobCreatePage() {
  const myCompanyQuery = useMyCompanyQuery();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Post a New Job"
        description="Optionally draft a job description with AI, review every section, and publish your listing."
        actions={
          <Link to="/app/recruiter/jobs">
            <Button variant="secondary" size="sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Recruiter Jobs
            </Button>
          </Link>
        }
      />

      <RecruiterJobForm
        mode="create"
        defaultCompanyName={myCompanyQuery.data?.company_name || ""}
      />
    </div>
  );
}
