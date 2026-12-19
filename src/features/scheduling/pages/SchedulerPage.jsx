import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import PageHeader from "../../../components/shared/PageHeader";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { useJobsQuery } from "../../jobs/hooks/useJobs";
import { filterRecruiterJobs } from "../../recruiter/schemas/recruiter.schema";
import SavedSchedulesList from "../components/SavedSchedulesList";
import SchedulerBuilderForm from "../components/SchedulerBuilderForm";
import ScheduleSolveResult from "../components/ScheduleSolveResult";
import { useSavedSchedulesQuery } from "../hooks/useScheduling";

export default function SchedulerPage() {
  const { user, role } = useAuth();
  const [solveResult, setSolveResult] = useState(null);

  const schedulesQuery = useSavedSchedulesQuery();
  const jobsQuery = useJobsQuery({});
  const ownedJobs = filterRecruiterJobs(jobsQuery.data, user?.id, role);
  const schedules = Array.isArray(schedulesQuery.data)
    ? schedulesQuery.data
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Interview Scheduler (CSP)"
        description="Run the backend Constraint Satisfaction solver for conflict-free multi-round interview scheduling and manage saved schedules."
      />

      <Card className="border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-600">
        Backend scope: Supports solving and saving conflict-free schedules
        created by your account. Editing, deleting, or calendar sync of saved
        schedules is not supported by the backend API.
      </Card>

      <SchedulerBuilderForm onSolved={setSolveResult} />

      <ScheduleSolveResult solveResult={solveResult} jobs={ownedJobs} />

      <div className="space-y-4">
        <h2 className="text-base font-semibold text-slate-900">
          Saved Schedules ({schedules.length})
        </h2>

        {schedulesQuery.isLoading ? (
          <FormCardSkeleton rows={3} />
        ) : schedulesQuery.isError ? (
          <ErrorState
            error={schedulesQuery.error}
            onRetry={schedulesQuery.refetch}
          />
        ) : schedules.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="No saved interview schedules yet"
            description="Run the CSP scheduler above and save a solved schedule to keep a record here."
          />
        ) : (
          <SavedSchedulesList schedules={schedules} />
        )}
      </div>
    </div>
  );
}
