import { Compass, GitCompare } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { SUPPORTED_ALGORITHMS } from "../schemas/careerPath.schema";

const SELECT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function CareerPathSearchForm({
  roles,
  selectedSlug,
  algorithm,
  onSelectRole,
  onSelectAlgorithm,
  onSearch,
  onCompare,
  isSearching,
  isComparing,
  validationError,
}) {
  const isBusy = isSearching || isComparing;

  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <Card className="p-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Career path search & algorithm controls
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Run backend graph search for your selected target role or compare all
          supported search algorithms.
        </p>
      </div>

      {validationError && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {validationError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="career-role-select"
            label="Target career role"
            required
          >
            <select
              id="career-role-select"
              value={selectedSlug}
              disabled={isBusy}
              onChange={(event) => onSelectRole(event.target.value)}
              className={SELECT_CLASS}
            >
              <option value="">Select a career role</option>
              {roles.map((role) => (
                <option key={role.id || role.slug} value={role.slug}>
                  {role.role_name}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="career-algorithm-select"
            label="Search algorithm"
            required
          >
            <select
              id="career-algorithm-select"
              value={algorithm}
              disabled={isBusy}
              onChange={(event) => onSelectAlgorithm(event.target.value)}
              className={SELECT_CLASS}
            >
              {SUPPORTED_ALGORITHMS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label} ({item.value.toUpperCase()})
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
          <Button
            type="button"
            variant="secondary"
            disabled={!selectedSlug || isBusy}
            isLoading={isComparing}
            onClick={onCompare}
          >
            <GitCompare className="h-4 w-4" aria-hidden="true" />
            {isComparing ? "Comparing..." : "Compare all algorithms"}
          </Button>
          <Button
            type="submit"
            disabled={!selectedSlug || isBusy}
            isLoading={isSearching}
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            {isSearching ? "Searching path..." : "Find career path"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
