import { useEffect, useMemo, useState } from "react";
import { Bookmark, Briefcase, ClipboardList } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import JobCard from "../components/JobCard";
import JobFilters from "../components/JobFilters";
import JobSearchBar from "../components/JobSearchBar";
import { useJobsQuery, useSavedJobsQuery } from "../hooks/useJobs";
import {
  extractSavedJobRecord,
  jobFilterSchema,
} from "../schemas/jobs.schema";

export default function JobBoardPage() {
  const location = useLocation();
  const { isAuthenticated, role } = useAuth();
  const canUseStudentActions = Boolean(
    isAuthenticated && (role === "student" || role === "admin"),
  );

  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [jobType, setJobType] = useState("");
  const [remoteType, setRemoteType] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const validatedFilters = useMemo(() => {
    const parsed = jobFilterSchema.safeParse({
      q: debouncedQuery,
      job_type: jobType,
      remote_type: remoteType,
    });
    return parsed.success
      ? parsed.data
      : { q: "", job_type: "", remote_type: "" };
  }, [debouncedQuery, jobType, remoteType]);

  const jobsQuery = useJobsQuery(validatedFilters);
  const savedJobsQuery = useSavedJobsQuery({ enabled: canUseStudentActions });

  const jobs = Array.isArray(jobsQuery.data) ? jobsQuery.data : [];
  const savedJobIds = useMemo(() => {
    const rows = Array.isArray(savedJobsQuery.data) ? savedJobsQuery.data : [];
    const ids = new Set();
    for (const row of rows) {
      const record = extractSavedJobRecord(row);
      if (record.jobId) {
        ids.add(record.jobId);
      }
    }
    return ids;
  }, [savedJobsQuery.data]);

  const hasActiveFilters = Boolean(
    searchInput.trim() || jobType || remoteType,
  );
  const detailBasePath = location.pathname.startsWith("/app")
    ? "/app/jobs"
    : "/jobs";

  function handleClearFilters() {
    setSearchInput("");
    setDebouncedQuery("");
    setJobType("");
    setRemoteType("");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Job Board"
        description="Explore active job openings across companies, filter by role arrangement, save listings, and submit applications."
        actions={
          canUseStudentActions ? (
            <div className="flex flex-wrap gap-2">
              <Link to="/app/jobs/saved">
                <Button variant="secondary" size="sm">
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  Saved Jobs
                </Button>
              </Link>
              <Link to="/app/jobs/applications">
                <Button variant="secondary" size="sm">
                  <ClipboardList className="h-4 w-4" aria-hidden="true" />
                  My Applications
                </Button>
              </Link>
            </div>
          ) : null
        }
      />

      <Card className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <JobSearchBar
            value={searchInput}
            onChange={setSearchInput}
            onClear={() => {
              setSearchInput("");
              setDebouncedQuery("");
            }}
          />

          <JobFilters
            jobType={jobType}
            remoteType={remoteType}
            hasActiveFilters={hasActiveFilters}
            onJobTypeChange={setJobType}
            onRemoteTypeChange={setRemoteType}
            onClearAll={handleClearFilters}
          />
        </div>
      </Card>

      {jobsQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : jobsQuery.isError ? (
        <ErrorState error={jobsQuery.error} onRetry={jobsQuery.refetch} />
      ) : jobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title={
            hasActiveFilters
              ? "No jobs match your filters"
              : "No active job listings available"
          }
          description={
            hasActiveFilters
              ? "Try broadening your search query or clearing your active filters."
              : "Check back soon as recruiters publish new job opportunities."
          }
          actionLabel={hasActiveFilters ? "Clear filters" : undefined}
          onAction={hasActiveFilters ? handleClearFilters : undefined}
        />
      ) : (
        <div className="space-y-4">
          <p className="text-xs font-medium text-slate-500">
            Showing {jobs.length} {jobs.length === 1 ? "job" : "jobs"}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={savedJobIds.has(job.id)}
                detailBasePath={detailBasePath}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
