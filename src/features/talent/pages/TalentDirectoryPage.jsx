import { useEffect, useMemo, useState } from "react";
import { GraduationCap, Search, X } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import TalentCard from "../components/TalentCard";
import { useTalentDirectoryQuery } from "../hooks/useTalent";
import {
  extractUniqueBadges,
  filterAndSortTalent,
  formatTalentBadgeLabel,
  talentSearchSchema,
} from "../schemas/talent.schema";

export default function TalentDirectoryPage() {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [badgeFilter, setBadgeFilter] = useState("");
  const [sortBy, setSortBy] = useState("cgpa_desc");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const validatedQuery = useMemo(() => {
    const parsed = talentSearchSchema.safeParse({ q: debouncedQuery });
    return parsed.success ? parsed.data.q : "";
  }, [debouncedQuery]);

  const directoryQuery = useTalentDirectoryQuery(validatedQuery);

  const rawEntries = useMemo(
    () => (Array.isArray(directoryQuery.data) ? directoryQuery.data : []),
    [directoryQuery.data],
  );

  const availableBadges = useMemo(
    () => extractUniqueBadges(rawEntries),
    [rawEntries],
  );

  const visibleEntries = useMemo(
    () => filterAndSortTalent(rawEntries, { badgeFilter, sortBy }),
    [rawEntries, badgeFilter, sortBy],
  );

  const hasActiveFilters = Boolean(searchInput.trim() || badgeFilter);

  function handleClear() {
    setSearchInput("");
    setDebouncedQuery("");
    setBadgeFilter("");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Verified Talent Directory"
        description="Discover university-verified students with their academic summary and passed skill assessment badges."
      />

      <Card className="border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-600">
        Privacy scope: <code className="font-mono">GET /companies/talent-directory</code>{" "}
        exposes only university-approved academic summaries and passed badges.
        Private contact details and full student profile drill-downs are not
        exposed by the backend.
      </Card>

      <Card className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search verified students"
              maxLength={100}
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by name, university, degree, or verified badge..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {searchInput && (
              <button
                type="button"
                aria-label="Clear talent search"
                onClick={() => {
                  setSearchInput("");
                  setDebouncedQuery("");
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by verified badge"
              value={badgeFilter}
              onChange={(event) => setBadgeFilter(event.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="">All badges</option>
              {availableBadges.map((badge) => (
                <option key={badge} value={badge}>
                  {formatTalentBadgeLabel(badge)}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort verified students"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="cgpa_desc">Sort: Highest CGPA</option>
              <option value="batch_desc">Sort: Latest Batch</option>
              <option value="name_asc">Sort: Name (A–Z)</option>
            </select>

            {hasActiveFilters && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleClear}
              >
                Clear
              </Button>
            )}
          </div>
        </div>
      </Card>

      {directoryQuery.isLoading ? (
        <FormCardSkeleton rows={4} />
      ) : directoryQuery.isError ? (
        <ErrorState
          error={directoryQuery.error}
          onRetry={directoryQuery.refetch}
        />
      ) : visibleEntries.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          title={
            hasActiveFilters
              ? "No verified students match your filters"
              : "No university-verified students yet"
          }
          description={
            hasActiveFilters
              ? "Try adjusting or clearing your search query and badge filter."
              : "Approved student verifications will appear in this directory once reviewed."
          }
          actionLabel={hasActiveFilters ? "Clear filters" : undefined}
          onAction={hasActiveFilters ? handleClear : undefined}
        />
      ) : (
        <div className="space-y-4">
          <p className="text-xs font-medium text-slate-500">
            Showing {visibleEntries.length} verified{" "}
            {visibleEntries.length === 1 ? "student" : "students"}
          </p>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleEntries.map((student) => (
              <TalentCard key={student.student_id} student={student} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
