import { useState } from "react";
import { ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import ConsentedStudentsList from "../components/ConsentedStudentsList";
import { useConsentedStudentsQuery } from "../hooks/useAdmin";

export default function ConsentedStudentsPage() {
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const studentsQuery = useConsentedStudentsQuery({
    page,
    page_size: pageSize,
  });

  const items = Array.isArray(studentsQuery.data?.items)
    ? studentsQuery.data.items
    : [];
  const meta = studentsQuery.data?.meta || {
    page,
    page_size: pageSize,
    total: 0,
  };
  const totalPages = Math.max(1, Math.ceil((meta.total || 0) / pageSize));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Consented Student Placements"
        description="View placement prediction records shared by students who explicitly consented to officer visibility."
      />

      <Card className="border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-600">
        Privacy & RLS enforcement: Only placement predictions for students with{" "}
        <code className="font-mono">consent_share_with_officers = true</code>{" "}
        are returned by <code className="font-mono">GET /admin/students</code>{" "}
        (accessible exclusively to <code className="font-mono">placement_officer</code>).
      </Card>

      {studentsQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : studentsQuery.isError ? (
        <ErrorState
          error={studentsQuery.error}
          onRetry={studentsQuery.refetch}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          title="No consented placement records yet"
          description="Placement estimates from students who enable officer-sharing consent will appear here."
        />
      ) : (
        <div className="space-y-4">
          <ConsentedStudentsList items={items} />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-500">
              Page {page} of {totalPages} ({meta.total ?? items.length} total
              record{meta.total === 1 ? "" : "s"})
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={page <= 1 || studentsQuery.isFetching}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={page >= totalPages || studentsQuery.isFetching}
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
