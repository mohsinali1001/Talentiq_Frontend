import {
  Award,
  ClipboardCheck,
  GraduationCap,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { useModelsQuery } from "../../predictions/hooks/usePredictions";
import AdminSummaryCards from "../components/AdminSummaryCards";
import { useAdminSummaryQuery } from "../hooks/useAdmin";

export default function AdminOverviewPage() {
  const { role } = useAuth();
  const summaryQuery = useAdminSummaryQuery();
  const modelsQuery = useModelsQuery();

  const models = Array.isArray(modelsQuery.data) ? modelsQuery.data : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          role === "placement_officer"
            ? "Placement Officer Overview"
            : "Administration Overview"
        }
        description="Review aggregate ML prediction volume, placement outcome distribution, student averages, and active model registry metadata."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link to="/app/verification/review">
              <Button variant="secondary" size="sm">
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                Verification Review
              </Button>
            </Link>
            <Link to="/app/admin/skills">
              <Button variant="secondary" size="sm">
                <Award className="h-4 w-4" aria-hidden="true" />
                Skills & Graph
              </Button>
            </Link>
            {role === "placement_officer" && (
              <Link to="/app/officer/students">
                <Button size="sm">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  Consented Students
                </Button>
              </Link>
            )}
            {role === "admin" && (
              <Link to="/app/admin/users">
                <Button size="sm">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  User Management
                </Button>
              </Link>
            )}
          </div>
        }
      />

      {summaryQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : summaryQuery.isError ? (
        <ErrorState
          error={summaryQuery.error}
          onRetry={summaryQuery.refetch}
        />
      ) : (
        <AdminSummaryCards summary={summaryQuery.data} models={models} />
      )}
    </div>
  );
}
