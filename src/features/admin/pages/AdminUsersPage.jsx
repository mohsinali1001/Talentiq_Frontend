import { useState } from "react";
import { ChevronLeft, ChevronRight, Users } from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import UsersManagementTable from "../components/UsersManagementTable";
import { useAdminUsersQuery } from "../hooks/useAdmin";

export default function AdminUsersPage() {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const usersQuery = useAdminUsersQuery({ page, page_size: pageSize });

  const users = Array.isArray(usersQuery.data?.items)
    ? usersQuery.data.items
    : [];
  const meta = usersQuery.data?.meta || { page, page_size: pageSize, total: 0 };
  const totalPages = Math.max(1, Math.ceil((meta.total || 0) / pageSize));

  return (
    <div className="space-y-6">
      <PageHeader
        title="User & Role Management"
        description="Inspect registered TalentIQ user profiles and update account roles."
      />

      <Card className="border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-600">
        Backend scope: Supports paginated listing (<code className="font-mono">GET /admin/users</code>)
        and assigning roles via <code className="font-mono">RoleUpdateRequest</code>{" "}
        (<code className="font-mono">student</code>, <code className="font-mono">placement_officer</code>,{" "}
        <code className="font-mono">hr_demo</code>, <code className="font-mono">admin</code>). User creation,
        deletion, search filtering, and <code className="font-mono">recruiter</code> role
        assignment are not exposed by the backend schema.
      </Card>

      {usersQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : usersQuery.isError ? (
        <ErrorState error={usersQuery.error} onRetry={usersQuery.refetch} />
      ) : users.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No user accounts found"
          description="Registered accounts returned by the backend will appear here."
        />
      ) : (
        <div className="space-y-4">
          <UsersManagementTable
            users={users}
            currentUserId={user?.id || ""}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-500">
              Page {page} of {totalPages} ({meta.total ?? users.length} total
              user{meta.total === 1 ? "" : "s"})
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={page <= 1 || usersQuery.isFetching}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={page >= totalPages || usersQuery.isFetching}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
