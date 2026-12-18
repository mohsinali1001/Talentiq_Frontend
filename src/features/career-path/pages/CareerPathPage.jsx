import { useState } from "react";
import { Link } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import AlgorithmComparison from "../components/AlgorithmComparison";
import CareerPathResult from "../components/CareerPathResult";
import CareerPathSearchForm from "../components/CareerPathSearchForm";
import CareerRoleSelector from "../components/CareerRoleSelector";
import {
  useCareerRolesQuery,
  useCompareCareerPathsMutation,
  useSearchCareerPathMutation,
} from "../hooks/useCareerPath";
import {
  careerPathCompareSchema,
  careerPathSearchSchema,
} from "../schemas/careerPath.schema";

export default function CareerPathPage() {
  const rolesQuery = useCareerRolesQuery();
  const searchMutation = useSearchCareerPathMutation();
  const compareMutation = useCompareCareerPathsMutation();

  const [selectedSlug, setSelectedSlug] = useState("");
  const [algorithm, setAlgorithm] = useState("astar");
  const [formError, setFormError] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [comparisonResult, setComparisonResult] = useState(null);

  const roles = Array.isArray(rolesQuery.data) ? rolesQuery.data : [];

  function handleSelectRole(slug) {
    setSelectedSlug(slug);
    setFormError("");
  }

  async function handleSearch(overrideSlug) {
    setFormError("");
    const targetSlug = overrideSlug ?? selectedSlug;

    const parsed = careerPathSearchSchema.safeParse({
      role_slug: targetSlug,
      algorithm,
    });

    if (!parsed.success) {
      setFormError(
        parsed.error.issues[0]?.message || "Invalid career path selection.",
      );
      return;
    }

    try {
      const result = await searchMutation.mutateAsync(parsed.data);
      setSearchResult(result);
    } catch (error) {
      setFormError(
        error?.normalized?.message ||
          error?.message ||
          "Unable to search career path. Please try again.",
      );
    }
  }

  async function handleCompare() {
    setFormError("");

    const parsed = careerPathCompareSchema.safeParse({
      role_slug: selectedSlug,
    });

    if (!parsed.success) {
      setFormError(
        parsed.error.issues[0]?.message || "Please select a target career role.",
      );
      return;
    }

    try {
      const result = await compareMutation.mutateAsync(parsed.data);
      setComparisonResult(result);
    } catch (error) {
      setFormError(
        error?.normalized?.message ||
          error?.message ||
          "Unable to compare algorithms. Please try again.",
      );
    }
  }

  function handleExplorePath(slug) {
    setSelectedSlug(slug);
    handleSearch(slug);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Career Path Planner"
        description="Discover active career roles, map prerequisite skill paths with backend search algorithms, and compare algorithm behavior."
        actions={
          <Link to="/app/analytics/what-if">
            <Button variant="secondary">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              What-If Analysis
            </Button>
          </Link>
        }
      />

      {rolesQuery.isLoading ? (
        <div className="space-y-6">
          <FormCardSkeleton rows={4} />
          <FormCardSkeleton rows={2} />
        </div>
      ) : rolesQuery.isError ? (
        <ErrorState error={rolesQuery.error} onRetry={rolesQuery.refetch} />
      ) : (
        <div className="space-y-6">
          <CareerRoleSelector
            roles={roles}
            selectedSlug={selectedSlug}
            onSelectRole={handleSelectRole}
            onExplorePath={handleExplorePath}
          />

          {roles.length > 0 && (
            <CareerPathSearchForm
              roles={roles}
              selectedSlug={selectedSlug}
              algorithm={algorithm}
              onSelectRole={handleSelectRole}
              onSelectAlgorithm={(value) => {
                setAlgorithm(value);
                setFormError("");
              }}
              onSearch={() => handleSearch()}
              onCompare={handleCompare}
              isSearching={searchMutation.isPending}
              isComparing={compareMutation.isPending}
              validationError={formError}
            />
          )}

          <CareerPathResult result={searchResult} />

          <AlgorithmComparison comparison={comparisonResult} />
        </div>
      )}
    </div>
  );
}
