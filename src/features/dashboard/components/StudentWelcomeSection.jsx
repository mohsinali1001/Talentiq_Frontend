import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { formatRoleLabel } from "../../../lib/utils/formatters";

export default function StudentWelcomeSection({ profile, role }) {
  return (
    <Card className="p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            {formatRoleLabel(role)} Workspace
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, {profile?.full_name || "Student"}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-500">
            Review your career readiness, track profile setup progress, and plan
            your skill path toward your target role.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-3">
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
