import { Check, Plus, Search } from "lucide-react";
import Card from "../../../components/ui/Card";

export default function SkillCataloguePicker({
  groupedCatalogue,
  selectedIds,
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  onAddSkill,
  isSaving,
}) {
  const categories = groupedCatalogue.map((group) => group.category).filter(Boolean);

  const filteredGroups = groupedCatalogue
    .filter((group) => !activeCategory || group.category === activeCategory)
    .map((group) => {
      const q = searchQuery.trim().toLowerCase();
      const matchingSkills = q
        ? group.skills.filter((skill) => {
            const nameMatch = skill.skill_name?.toLowerCase().includes(q);
            const slugMatch = skill.slug?.toLowerCase().includes(q);
            const categoryMatch = skill.category?.toLowerCase().includes(q);
            const descMatch = skill.description?.toLowerCase().includes(q);
            return nameMatch || slugMatch || categoryMatch || descMatch;
          })
        : group.skills;

      return {
        ...group,
        skills: matchingSkills,
      };
    })
    .filter((group) => group.skills.length > 0);

  return (
    <Card className="p-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Skills catalogue
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Browse available skills and add them to your profile.
        </p>

        <div className="mt-4 relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search skills by name or topic..."
            aria-label="Search skills catalogue"
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {categories.length > 0 && (
          <div
            className="mt-3 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === ""}
              onClick={() => onCategoryChange("")}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                activeCategory === ""
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              All categories
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => onCategoryChange(category)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  activeCategory === category
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </div>

      {filteredGroups.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-500">
          {groupedCatalogue.length === 0
            ? "No skills are currently available in the catalogue."
            : "No skills match your current search or category filter."}
        </div>
      ) : (
        <div className="mt-5 space-y-6">
          {filteredGroups.map((group) => (
            <section key={group.category || "uncategorized"}>
              {group.category && (
                <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {group.category}
                </h3>
              )}
              <div className="grid gap-2.5 sm:grid-cols-2">
                {group.skills.map((skill) => {
                  const isSelected = selectedIds.has(skill.id);
                  return (
                    <div
                      key={skill.id}
                      className={`flex items-start justify-between gap-3 rounded-lg border p-3 transition ${
                        isSelected
                          ? "border-blue-200 bg-blue-50/50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-900">
                          {skill.skill_name}
                        </p>
                        {skill.description && (
                          <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                            {skill.description}
                          </p>
                        )}
                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          {typeof skill.effort_weeks === "number" && (
                            <span>{skill.effort_weeks}w effort</span>
                          )}
                          {skill.is_entry && (
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600">
                              Entry
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={isSelected || isSaving}
                        onClick={() => onAddSkill(skill)}
                        aria-label={
                          isSelected
                            ? `${skill.skill_name} already added`
                            : `Add ${skill.skill_name}`
                        }
                        className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                          isSelected
                            ? "border border-blue-200 bg-white text-blue-700"
                            : "bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50"
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            Add
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </Card>
  );
}
