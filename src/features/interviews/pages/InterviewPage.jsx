import { History } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import InterviewSetupForm from "../components/InterviewSetupForm";

export default function InterviewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Mock Interviews"
        description="Configure a role-targeted mock interview, submit answers one question at a time, and receive instant structured feedback."
        actions={
          <Link to="/app/student/interviews/history">
            <Button variant="secondary">
              <History className="h-4 w-4" aria-hidden="true" />
              Interview History
            </Button>
          </Link>
        }
      />

      <InterviewSetupForm />
    </div>
  );
}
