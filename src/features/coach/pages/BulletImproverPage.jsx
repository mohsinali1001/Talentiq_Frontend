import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import ResumeBulletImprover from "../components/ResumeBulletImprover";

export default function BulletImproverPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Resume Bullet Improver"
        description="Refine individual resume bullet points for a target role while keeping full control over your edits."
        actions={
          <Link to="/app/resume">
            <Button variant="secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Resume Studio
            </Button>
          </Link>
        }
      />

      <ResumeBulletImprover />
    </div>
  );
}
