import { Building2, Search } from "lucide-react";
import { useMemo, useState } from "react";
import PageHeader from "../../../components/shared/PageHeader";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import CompanyCard from "../components/CompanyCard";
import { useCompaniesQuery } from "../hooks/useCompanies";

export default function CompanyDirectoryPage() {
  const companiesQuery = useCompaniesQuery();
  const [searchTerm, setSearchTerm] = useState("");

  const companies = useMemo(() => {
    const list = Array.isArray(companiesQuery.data) ? companiesQuery.data : [];
    const term = searchTerm.trim().toLowerCase();
    if (!term) return list;
    return list.filter((company) => {
      const hay = `${company.company_name || ""} ${company.industry || ""} ${company.headquarters || ""} ${company.description || ""}`.toLowerCase();
      return hay.includes(term);
    });
  }, [companiesQuery.data, searchTerm]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Company Directory"
        description="Explore registered employers and hiring organizations on TalentIQ."
      />

      <Card className="p-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Filter companies"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Filter companies by name, industry, or headquarters..."
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </Card>

      {companiesQuery.isLoading ? (
        <FormCardSkeleton rows={4} />
      ) : companiesQuery.isError ? (
        <ErrorState
          error={companiesQuery.error}
          onRetry={companiesQuery.refetch}
        />
      ) : companies.length === 0 ? (
        <EmptyState
          icon={Building2}
          title={
            searchTerm.trim()
              ? "No companies match your filter"
              : "No companies registered yet"
          }
          description={
            searchTerm.trim()
              ? "Try clearing or changing your search keyword."
              : "Registered recruiter company profiles will appear here once created."
          }
          actionLabel={searchTerm.trim() ? "Clear filter" : undefined}
          onAction={searchTerm.trim() ? () => setSearchTerm("") : undefined}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      )}
    </div>
  );
}
