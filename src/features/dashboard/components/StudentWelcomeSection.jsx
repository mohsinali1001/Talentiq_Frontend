import { Link } from "react-router-dom";
import { ArrowRight, Compass, FileText } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { formatRoleLabel } from "../../../lib/utils/formatters";

export default function StudentWelcomeSection({ profile, role }) {
  return (
    <Card className="overflow-hidden border-slate-200/90">
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/90 bg-teal-50/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-teal-800">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden="true" />
            {formatRoleLabel(role)} Workspace
          </div>
          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, {profile?.full_name || "Student"}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
            Monitor your career readiness index, complete academic and skill
            records, and map your next step toward your target role.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Link to="/app/resume">
            <Button variant="secondary">
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume Studio
            </Button>
          </Link>
          <Link to="/app/student/career-path">
            <Button>
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explore Career Path
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
