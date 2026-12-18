import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Info } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import ATSScoreForm from "../components/ATSScoreForm";
import ATSScoreResult from "../components/ATSScoreResult";

export default function ATSScorePage() {
  const location = useLocation();
  const initialResumeText =
    typeof location.state?.resumeText === "string"
      ? location.state.resumeText
      : "";

  const [result, setResult] = useState(null);

  return (
    <div className="space-y-6">
      <PageHeader
        title="ATS Resume Scorer"
        description="Evaluate your resume text against a job description and required skills."
        actions={
          <Link to="/app/resume">
            <Button variant="secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Resume Studio
            </Button>
          </Link>
        }
      />

      <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3.5 text-sm text-blue-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
        <p>
          ATS analysis is an automated estimate based on the supplied resume and
          job information. It does not guarantee shortlisting or employment.
        </p>
      </div>

      <ATSScoreForm
        initialResumeText={initialResumeText}
        onResult={setResult}
      />

      <ATSScoreResult result={result} />
    </div>
  );
}
