import { Award, Trash2 } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { PROFICIENCY_OPTIONS } from "../schemas/skills.schema";

export default function SelectedSkillsList({
  selectedSkills,
  hasUnsavedChanges,
  isSaving,
  onChangeProficiency,
  onRemoveSkill,
  onReset,
  onSave,
}) {
  return (
    <Card className="h-fit p-6">
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-slate-900">
            Selected skills ({selectedSkills.length})
          </h2>
          {hasUnsavedChanges && (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
              Unsaved changes
            </span>
          )}
        </div>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Saving updates your complete skill list on the server (full
          replacement).
        </p>
      </div>

      {selectedSkills.length === 0 ? (
        <div className="py-8 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <Award className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-sm font-medium text-slate-900">
            No skills selected
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Add skills from the catalogue to build your skill profile.
          </p>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {selectedSkills.map((item) => (
            <li
              key={item.skill_id}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900">
                    {item.skill_name}
                  </p>
                  {item.category && (
                    <p className="text-xs text-slate-500">{item.category}</p>
                  )}
                </div>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => onRemoveSkill(item.skill_id)}
                  aria-label={`Remove ${item.skill_name}`}
                  className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3">
                <label
                  htmlFor={`proficiency-${item.skill_id}`}
                  className="mb-1 block text-xs font-medium text-slate-600"
                >
                  Proficiency level
                </label>
                <select
                  id={`proficiency-${item.skill_id}`}
                  value={item.proficiency_level}
                  disabled={isSaving}
                  onChange={(event) =>
                    onChangeProficiency(
                      item.skill_id,
                      Number(event.target.value),
                    )
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  {PROFICIENCY_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
        <Button
          type="button"
          variant="secondary"
          disabled={!hasUnsavedChanges || isSaving}
          onClick={onReset}
        >
          Reset
        </Button>
        <Button
          type="button"
          isLoading={isSaving}
          disabled={!hasUnsavedChanges}
          onClick={onSave}
        >
          {isSaving ? "Saving..." : "Save skill list"}
        </Button>
      </div>
    </Card>
  );
}
