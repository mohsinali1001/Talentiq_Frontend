import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import ConfirmDialog from "../../../components/shared/ConfirmDialog";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import {
  useCreateSkillNodeMutation,
  useDeleteSkillNodeMutation,
  useUpdateSkillNodeMutation,
} from "../hooks/useAdmin";
import {
  SKILL_CATEGORIES,
  skillNodeCreateFormSchema,
  skillNodeUpdateFormSchema,
  toSkillNodeCreatePayload,
  toSkillNodeUpdatePayload,
} from "../schemas/admin.schema";

const INPUT_CLASSES =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-50";

export default function SkillNodesManager({ skills = [] }) {
  const toast = useToast();
  const createMutation = useCreateSkillNodeMutation();
  const updateMutation = useUpdateSkillNodeMutation();
  const deleteMutation = useDeleteSkillNodeMutation();

  const [editingSkill, setEditingSkill] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const createForm = useForm({
    resolver: zodResolver(skillNodeCreateFormSchema),
    defaultValues: {
      slug: "",
      skill_name: "",
      category: "Foundation",
      description: "",
      effort_weeks: 2,
      is_entry: false,
    },
  });

  const editForm = useForm({
    resolver: zodResolver(skillNodeUpdateFormSchema),
    values: editingSkill
      ? {
          skill_name: editingSkill.skill_name ?? "",
          category: editingSkill.category ?? "Foundation",
          description: editingSkill.description ?? "",
          effort_weeks: editingSkill.effort_weeks ?? 2,
          is_entry: Boolean(editingSkill.is_entry),
        }
      : {
          skill_name: "",
          category: "Foundation",
          description: "",
          effort_weeks: 2,
          is_entry: false,
        },
  });

  async function handleCreate(values) {
    try {
      const payload = toSkillNodeCreatePayload(values);
      await createMutation.mutateAsync(payload);
      createForm.reset({
        slug: "",
        skill_name: "",
        category: "Foundation",
        description: "",
        effort_weeks: 2,
        is_entry: false,
      });
      toast.success("Skill node created.");
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to create skill node.",
      );
    }
  }

  async function handleUpdate(values) {
    if (!editingSkill?.id) return;
    try {
      const payload = toSkillNodeUpdatePayload(values);
      await updateMutation.mutateAsync({ skillId: editingSkill.id, payload });
      setEditingSkill(null);
      toast.success("Skill node updated.");
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to update skill node.",
      );
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget?.id) return;
    try {
      await deleteMutation.mutateAsync(deleteTarget.id);
      setDeleteTarget(null);
      toast.success("Skill node deleted.");
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to delete skill node (it may be referenced as a role goal skill).",
      );
    }
  }

  return (
    <div className="space-y-6">
      {/* Create Skill Form */}
      <Card className="p-6">
        <h2 className="text-base font-semibold text-slate-900">
          Add Skill Node
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Creates a new node in <code className="font-mono">skill_nodes</code>{" "}
          via <code className="font-mono">POST /admin/skills</code>.
        </p>

        <form
          onSubmit={createForm.handleSubmit(handleCreate)}
          className="mt-4 space-y-4"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FormField
              label="Slug"
              required
              helperText="Lowercase & hyphens only"
              error={createForm.formState.errors.slug?.message}
            >
              <input
                type="text"
                placeholder="e.g., python-basics"
                className={INPUT_CLASSES}
                {...createForm.register("slug")}
              />
            </FormField>

            <FormField
              label="Skill Name"
              required
              error={createForm.formState.errors.skill_name?.message}
            >
              <input
                type="text"
                placeholder="e.g., Python Basics"
                className={INPUT_CLASSES}
                {...createForm.register("skill_name")}
              />
            </FormField>

            <FormField
              label="Category"
              required
              error={createForm.formState.errors.category?.message}
            >
              <select className={INPUT_CLASSES} {...createForm.register("category")}>
                {SKILL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              label="Effort Weeks (1–26)"
              required
              error={createForm.formState.errors.effort_weeks?.message}
            >
              <input
                type="number"
                min={1}
                max={26}
                step={1}
                className={INPUT_CLASSES}
                {...createForm.register("effort_weeks")}
              />
            </FormField>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <FormField
                label="Description (optional)"
                error={createForm.formState.errors.description?.message}
              >
                <input
                  type="text"
                  maxLength={250}
                  placeholder="Short description (max 250 chars)"
                  className={INPUT_CLASSES}
                  {...createForm.register("description")}
                />
              </FormField>
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                  {...createForm.register("is_entry")}
                />
                <span>Entry-level skill</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              isLoading={createMutation.isPending}
              disabled={createMutation.isPending}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Create Skill</span>
            </Button>
          </div>
        </form>
      </Card>

      {/* Edit Panel */}
      {editingSkill && (
        <Card className="border-blue-200 bg-blue-50/30 p-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Editing Skill: {editingSkill.skill_name}
              </h3>
              <p className="font-mono text-xs text-slate-500">
                Slug: {editingSkill.slug} (read-only)
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setEditingSkill(null)}
            >
              Cancel
            </Button>
          </div>

          <form
            onSubmit={editForm.handleSubmit(handleUpdate)}
            className="mt-4 space-y-4"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                label="Skill Name"
                required
                error={editForm.formState.errors.skill_name?.message}
              >
                <input
                  type="text"
                  className={INPUT_CLASSES}
                  {...editForm.register("skill_name")}
                />
              </FormField>

              <FormField
                label="Category"
                required
                error={editForm.formState.errors.category?.message}
              >
                <select className={INPUT_CLASSES} {...editForm.register("category")}>
                  {SKILL_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                label="Effort Weeks (1–26)"
                required
                error={editForm.formState.errors.effort_weeks?.message}
              >
                <input
                  type="number"
                  min={1}
                  max={26}
                  step={1}
                  className={INPUT_CLASSES}
                  {...editForm.register("effort_weeks")}
                />
              </FormField>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <FormField
                  label="Description (optional)"
                  error={editForm.formState.errors.description?.message}
                >
                  <input
                    type="text"
                    maxLength={250}
                    className={INPUT_CLASSES}
                    {...editForm.register("description")}
                  />
                </FormField>
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-blue-600"
                    {...editForm.register("is_entry")}
                  />
                  <span>Entry-level skill</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                isLoading={updateMutation.isPending}
                disabled={updateMutation.isPending}
              >
                Save Skill Changes
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Existing Skills Table */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h3 className="text-sm font-semibold text-slate-900">
            Skill Catalogue ({skills.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Skill</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Effort</th>
                <th className="px-4 py-3">Entry</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {skills.map((skill) => (
                <tr key={skill.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">
                      {skill.skill_name}
                    </p>
                    <p className="font-mono text-xs text-slate-500">
                      {skill.slug}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-700">
                    {skill.category}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {skill.effort_weeks} wk
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {skill.is_entry ? "Yes" : "No"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-2">
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => setEditingSkill(skill)}
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit
                      </Button>
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => setDeleteTarget(skill)}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {skills.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-6 text-center text-sm text-slate-500"
                  >
                    No skill nodes returned.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Skill Node"
        description={
          deleteTarget
            ? `Delete "${deleteTarget.skill_name}" (${deleteTarget.slug})? Skills referenced as a career role goal skill cannot be deleted.`
            : ""
        }
        confirmLabel="Delete Skill"
        confirmVariant="danger"
        isLoading={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
