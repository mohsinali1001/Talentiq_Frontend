import { useMemo, useState } from "react";
import { Check, Compass, Search, Target } from "lucide-react";
import Card from "../../../components/ui/Card";
import EmptyState from "../../../components/ui/EmptyState";

export default function CareerRoleSelector({
  roles,
  selectedSlug,
  onSelectRole,
  onExplorePath,
}) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRoles = useMemo(() => {
    if (!Array.isArray(roles)) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return roles;

    return roles.filter((role) => {
      const nameMatch = role.role_name?.toLowerCase().includes(q);
      const descMatch = role.description?.toLowerCase().includes(q);
      const slugMatch = role.slug?.toLowerCase().includes(q);
      const skillMatch = Array.isArray(role.required_skills)
        ? role.required_skills.some((skill) =>
            skill.skill_name?.toLowerCase().includes(q),
          )
        : false;
      return nameMatch || descMatch || slugMatch || skillMatch;
    });
  }, [roles, searchQuery]);

  if (!Array.isArray(roles) || roles.length === 0) {
    return (
      <EmptyState
        icon={Compass}
        title="No career roles available"
        description="The career role catalogue currently has no active roles."
      />
    );
  }

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Target career roles ({roles.length})
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Choose a role from the TalentIQ catalogue to compute your learning
            path.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Filter roles or required skills..."
            aria-label="Filter career roles"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {filteredRoles.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">
          No career roles match &ldquo;{searchQuery.trim()}&rdquo;.
        </p>
      ) : (
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {filteredRoles.map((role) => {
            const isSelected = selectedSlug === role.slug;
            const requiredSkills = Array.isArray(role.required_skills)
              ? role.required_skills
              : [];

            return (
              <div
                key={role.id || role.slug}
                className={`flex flex-col justify-between rounded-xl border p-4 transition ${
                  isSelected
                    ? "border-blue-500 bg-blue-50/40 ring-1 ring-blue-500"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {role.role_name}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-slate-500">
                        {role.slug}
                      </p>
                    </div>

                    {isSelected && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-medium text-white">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Selected
                      </span>
                    )}
                  </div>

                  {role.description && (
                    <p className="mt-2.5 text-sm leading-6 text-slate-600">
                      {role.description}
                    </p>
                  )}

                  {role.goal_skill && (
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
                      <Target className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      <span>
                        Goal skill:{" "}
                        <span className="font-medium text-slate-900">
                          {role.goal_skill.skill_name}
                        </span>
                      </span>
                    </div>
                  )}

                  {requiredSkills.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {requiredSkills.map((skill) => (
                        <span
                          key={skill.id || skill.slug}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700"
                        >
                          {skill.skill_name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3">
                  <button
                    type="button"
                    onClick={() => onSelectRole(role.slug)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? "bg-blue-100 text-blue-800"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {isSelected ? "Selected role" : "Select role"}
                  </button>

                  {onExplorePath && (
                    <button
                      type="button"
                      onClick={() => onExplorePath(role.slug)}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                    >
                      Find career path →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
