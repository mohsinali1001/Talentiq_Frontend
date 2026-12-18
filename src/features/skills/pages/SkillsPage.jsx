import { useMemo, useState } from "react";
import { useToast } from "../../../app/providers/toastContext";
import PageHeader from "../../../components/shared/PageHeader";
import ErrorState from "../../../components/ui/ErrorState";
import { FormCardSkeleton } from "../../../components/ui/Skeleton";
import SelectedSkillsList from "../components/SelectedSkillsList";
import SkillCataloguePicker from "../components/SkillCataloguePicker";
import {
  useMySkillsQuery,
  useReplaceMySkillsMutation,
  useSkillsCatalogueQuery,
} from "../hooks/useSkills";
import { userSkillsReplaceSchema } from "../schemas/skills.schema";

function normalizeCatalogue(rawCatalogue) {
  if (!rawCatalogue) return [];

  if (Array.isArray(rawCatalogue)) {
    const groups = new Map();
    for (const skill of rawCatalogue) {
      const cat = skill.category || "";
      if (!groups.has(cat)) {
        groups.set(cat, []);
      }
      groups.get(cat).push(skill);
    }
    return Array.from(groups.entries()).map(([category, skills]) => ({
      category,
      skills,
    }));
  }

  if (typeof rawCatalogue === "object") {
    return Object.entries(rawCatalogue).map(([category, skills]) => ({
      category,
      skills: Array.isArray(skills) ? skills : [],
    }));
  }

  return [];
}

function mapServerSkills(mySkills) {
  if (!Array.isArray(mySkills)) return [];
  return mySkills.map((entry) => ({
    skill_id: entry.skill_id,
    proficiency_level: Number(entry.proficiency_level) || 1,
    skill_name:
      entry.skill_nodes?.skill_name || entry.skill_name || entry.skill_id,
    category: entry.skill_nodes?.category || entry.category || "",
  }));
}

function serializeSelection(items) {
  return JSON.stringify(
    [...items]
      .map((item) => ({
        skill_id: item.skill_id,
        proficiency_level: item.proficiency_level,
      }))
      .sort((a, b) => a.skill_id.localeCompare(b.skill_id)),
  );
}

export default function SkillsPage() {
  const toast = useToast();
  const catalogueQuery = useSkillsCatalogueQuery();
  const mySkillsQuery = useMySkillsQuery();
  const replaceMutation = useReplaceMySkillsMutation();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [draftSkills, setDraftSkills] = useState(null);
  const [saveError, setSaveError] = useState("");

  const serverMappedSkills = useMemo(
    () => mapServerSkills(mySkillsQuery.data),
    [mySkillsQuery.data],
  );

  const activeSkills = draftSkills ?? serverMappedSkills;

  const groupedCatalogue = useMemo(
    () => normalizeCatalogue(catalogueQuery.data),
    [catalogueQuery.data],
  );

  const selectedIds = useMemo(
    () => new Set(activeSkills.map((item) => item.skill_id)),
    [activeSkills],
  );

  const hasUnsavedChanges = useMemo(
    () =>
      draftSkills !== null &&
      serializeSelection(activeSkills) !==
        serializeSelection(serverMappedSkills),
    [draftSkills, activeSkills, serverMappedSkills],
  );

  function handleAddSkill(skill) {
    setSaveError("");
    setDraftSkills((current) => {
      const base = current ?? serverMappedSkills;
      if (base.some((item) => item.skill_id === skill.id)) {
        return base;
      }
      return [
        ...base,
        {
          skill_id: skill.id,
          proficiency_level: 1,
          skill_name: skill.skill_name,
          category: skill.category || "",
        },
      ];
    });
  }

  function handleChangeProficiency(skillId, level) {
    setSaveError("");
    setDraftSkills((current) =>
      (current ?? serverMappedSkills).map((item) =>
        item.skill_id === skillId
          ? { ...item, proficiency_level: level }
          : item,
      ),
    );
  }

  function handleRemoveSkill(skillId) {
    setSaveError("");
    setDraftSkills((current) =>
      (current ?? serverMappedSkills).filter(
        (item) => item.skill_id !== skillId,
      ),
    );
  }

  function handleReset() {
    setSaveError("");
    setDraftSkills(null);
  }

  async function handleSave() {
    setSaveError("");

    const payloadItems = activeSkills.map((item) => ({
      skill_id: item.skill_id,
      proficiency_level: item.proficiency_level,
    }));

    const parsed = userSkillsReplaceSchema.safeParse({ skills: payloadItems });
    if (!parsed.success) {
      setSaveError(
        parsed.error.issues[0]?.message ||
          "One or more selected skills are invalid.",
      );
      return;
    }

    try {
      await replaceMutation.mutateAsync(parsed.data.skills);
      setDraftSkills(null);
      toast.success(
        "Skills saved",
        "Your complete skill selection has been updated.",
      );
    } catch (error) {
      setSaveError(
        error?.normalized?.message ||
          error?.message ||
          "Unable to save your skills. Please try again.",
      );
    }
  }

  const isLoading = catalogueQuery.isLoading || mySkillsQuery.isLoading;
  const queryError = catalogueQuery.error || mySkillsQuery.error;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Skills Management"
        description="Select skills from the TalentIQ catalogue and set your proficiency level from Beginner to Advanced."
      />

      {saveError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {saveError}
        </div>
      )}

      {isLoading ? (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FormCardSkeleton rows={6} />
          </div>
          <FormCardSkeleton rows={3} />
        </div>
      ) : catalogueQuery.isError || mySkillsQuery.isError ? (
        <ErrorState
          error={queryError}
          onRetry={() => {
            if (catalogueQuery.isError) catalogueQuery.refetch();
            if (mySkillsQuery.isError) mySkillsQuery.refetch();
          }}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SkillCataloguePicker
              groupedCatalogue={groupedCatalogue}
              selectedIds={selectedIds}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              onAddSkill={handleAddSkill}
              isSaving={replaceMutation.isPending}
            />
          </div>

          <SelectedSkillsList
            selectedSkills={activeSkills}
            hasUnsavedChanges={hasUnsavedChanges}
            isSaving={replaceMutation.isPending}
            onChangeProficiency={handleChangeProficiency}
            onRemoveSkill={handleRemoveSkill}
            onReset={handleReset}
            onSave={handleSave}
          />
        </div>
      )}
    </div>
  );
}
