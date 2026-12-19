import { useMemo, useState } from "react";
import { Award, Compass, GitBranch } from "lucide-react";
import PageHeader from "../../../components/shared/PageHeader";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import { useSkillsCatalogueQuery } from "../../skills/hooks/useSkills";
import CareerRolesManager from "../components/CareerRolesManager";
import SkillEdgesManager from "../components/SkillEdgesManager";
import SkillNodesManager from "../components/SkillNodesManager";
import { flattenGroupedSkills } from "../schemas/admin.schema";

const TABS = [
  { id: "skills", label: "Skill Nodes", icon: Award },
  { id: "edges", label: "Skill Edges", icon: GitBranch },
  { id: "roles", label: "Career Roles", icon: Compass },
];

export default function SkillGraphAdminPage() {
  const [activeTab, setActiveTab] = useState("skills");
  const skillsQuery = useSkillsCatalogueQuery();

  const flatSkills = useMemo(
    () => flattenGroupedSkills(skillsQuery.data),
    [skillsQuery.data],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Skill Graph & Career Roles Management"
        description="Manage skill nodes, prerequisite skill graph edges, and career roles used by TalentIQ career-path search."
      />

      <div
        role="tablist"
        aria-label="Skill graph management tabs"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {skillsQuery.isLoading ? (
        <FormCardSkeleton rows={5} />
      ) : skillsQuery.isError ? (
        <ErrorState error={skillsQuery.error} onRetry={skillsQuery.refetch} />
      ) : activeTab === "skills" ? (
        <SkillNodesManager skills={flatSkills} />
      ) : activeTab === "edges" ? (
        <SkillEdgesManager skills={flatSkills} />
      ) : (
        <CareerRolesManager skills={flatSkills} />
      )}
    </div>
  );
}
