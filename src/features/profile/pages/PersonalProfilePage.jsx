import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import PageHeader from "../../../components/shared/PageHeader";
import StatusBadge from "../../../components/shared/StatusBadge";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { formatDateTime, formatRoleLabel } from "../../../lib/utils/formatters";
import PersonalProfileForm from "../components/PersonalProfileForm";
import { useMyProfileQuery } from "../hooks/useProfile";

export default function PersonalProfilePage() {
  const { session, role } = useAuth();
  const { data: profile, isLoading, isError, error, refetch } =
    useMyProfileQuery();

  const resolvedEmail = profile?.email || session?.user?.email || null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Personal Profile"
        description="Manage your personal information, account status, and data consent preferences."
        actions={
          role === "student" ? (
            <Link to="/app/profile/academic">
              <Button variant="secondary">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Academic Profile
              </Button>
            </Link>
          ) : null
        }
      />

      {isLoading ? (
        <FormCardSkeleton rows={4} />
      ) : isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <PersonalProfileForm profile={profile} />
          </div>

          <Card className="h-fit p-6">
            <h2 className="text-base font-semibold text-slate-900">
              Account overview
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Read-only account metadata managed by TalentIQ.
            </p>

            <dl className="mt-5 space-y-4 text-sm">
              {resolvedEmail && (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Email address
                  </dt>
                  <dd className="mt-1 break-all font-medium text-slate-900">
                    {resolvedEmail}
                  </dd>
                </div>
              )}

              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Account role
                </dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {formatRoleLabel(profile?.role)}
                </dd>
              </div>

              {profile?.account_status && (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Account status
                  </dt>
                  <dd className="mt-1.5">
                    <StatusBadge status={profile.account_status} />
                  </dd>
                </div>
              )}

              {profile?.created_at && (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Member since
                  </dt>
                  <dd className="mt-1 text-slate-700">
                    {formatDateTime(profile.created_at)}
                  </dd>
                </div>
              )}

              {profile?.updated_at && (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Last updated
                  </dt>
                  <dd className="mt-1 text-slate-700">
                    {formatDateTime(profile.updated_at)}
                  </dd>
                </div>
              )}
            </dl>
          </Card>
        </div>
      )}
    </div>
  );
}
