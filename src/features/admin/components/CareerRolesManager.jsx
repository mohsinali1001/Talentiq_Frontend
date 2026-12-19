import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import { useToast } from "../../../app/providers/toastContext";
import ConfirmDialog from "../../../components/shared/ConfirmDialog";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import { useCareerRolesQuery } from "../../career-path/hooks/useCareerPath";
import {
  useCreateCareerRoleMutation,
  useDeleteCareerRoleMutation,
  useUpdateCareerRoleMutation,
} from "../hooks/useAdmin";
import {
  careerRoleCreateFormSchema,
  careerRoleUpdateFormSchema,
  toCareerRoleCreatePayload,
  toCareerRoleUpdatePayload,
} from "../schemas/admin.schema";

const INPUT_CLASSES =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

export default function CareerRolesManager({ skills = [] }) {
  const toast = useToast();
  const { role } = useAuth();
  const canReadRolesList = role === "admin";

  const rolesQuery = useCareerRolesQuery({ enabled: canReadRolesList });
  const createMutation = useCreateCareerRoleMutation();
  const updateMutation = useUpdateCareerRoleMutation();
  const deleteMutation = useDeleteCareerRoleMutation();

  const [sessionRoles, setSessionRoles] = useState([]);
  const [editingRole, setEditingRole] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const createForm = useForm({
    resolver: zodResolver(careerRoleCreateFormSchema),
    defaultValues: {
      slug: "",
      role_name: "",
      description: "",
      goal_skill_id: "",
      required_skill_ids: [],
      is_active: true,
    },
  });

  const editForm = useForm({
    resolver: zodResolver(careerRoleUpdateFormSchema),
    values: editingRole
      ? {
          role_name: editingRole.role_name ?? "",
          description: editingRole.description ?? "",
          goal_skill_id:
            editingRole.goal_skill?.id || editingRole.goal_skill_id || "",
          required_skill_ids: Array.isArray(editingRole.required_skills)
            ? editingRole.required_skills.map((s) => s.id)
            : [],
          is_active: editingRole.is_active ?? true,
        }
      : {
          role_name: "",
          description: "",
          goal_skill_id: "",
          required_skill_ids: [],
          is_active: true,
        },
  });

  const listedRoles = canReadRolesList
    ? Array.isArray(rolesQuery.data)
      ? rolesQuery.data
      : []
    : sessionRoles;

  async function handleCreate(values) {
    try {
      const payload = toCareerRoleCreatePayload(values);
      const created = await createMutation.mutateAsync(payload);
      if (created?.id) {
        setSessionRoles((prev) => [created, ...prev]);
      }
      createForm.reset({
        slug: "",
        role_name: "",
        description: "",
        goal_skill_id: "",
        required_skill_ids: [],
        is_active: true,
      });
      toast.success("Career role created.");
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to create career role.",
      );
    }
  }

  async function handleUpdate(values) {
    if (!editingRole?.id) return;
    try {
      const payload = toCareerRoleUpdatePayload(values);
      const updated = await updateMutation.mutateAsync({
        roleId: editingRole.id,
        payload,
      });
      setSessionRoles((prev) =>
        prev.map((r) => (r.id === editingRole.id ? { ...r, ...updated } : r)),
      );
      setEditingRole(null);
      toast.success("Career role updated.");
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to update career role.",
      );
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget?.id) return;
    try {
      await deleteMutation.mutateAsync(deleteTarget.id);
      setSessionRoles((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      setDeleteTarget(null);
      toast.success("Career role deleted.");
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to delete career role.",
      );
    }
  }

  return (
    <div className="space-y-6">
      {!canReadRolesList && (
        <Card className="border-amber-200 bg-amber-50/50 px-4 py-3 text-xs text-amber-900">
          Backend permission note: <code className="font-mono">GET /career-path/roles</code>{" "}
          restricts read access to <code className="font-mono">student</code> and{" "}
          <code className="font-mono">admin</code>. Placement officers can create
          career roles below and manage roles created during this session.
        </Card>
      )}

      {/* Create Role Form */}
      <Card className="p-6">
        <h2 className="text-base font-semibold text-slate-900">
          Create Career Role
        </h2>
        <form
          onSubmit={createForm.handleSubmit(handleCreate)}
          className="mt-4 space-y-4"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField
              label="Role Slug"
              required
              helperText="Lowercase & hyphens only"
              error={createForm.formState.errors.slug?.message}
            >
              <input
                type="text"
                placeholder="e.g., ml-engineer"
                className={INPUT_CLASSES}
                {...createForm.register("slug")}
              />
            </FormField>

            <FormField
              label="Role Name"
              required
              error={createForm.formState.errors.role_name?.message}
            >
              <input
                type="text"
                placeholder="e.g., Machine Learning Engineer"
                className={INPUT_CLASSES}
                {...createForm.register("role_name")}
              />
            </FormField>

            <FormField
              label="Goal Skill"
              required
              error={createForm.formState.errors.goal_skill_id?.message}
            >
              <select
                className={INPUT_CLASSES}
                {...createForm.register("goal_skill_id")}
              >
                <option value="">Select goal skill...</option>
                {skills.map((skill) => (
                  <option key={skill.id} value={skill.id}>
                    {skill.skill_name} ({skill.category})
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <FormField
            label="Description (optional)"
            error={createForm.formState.errors.description?.message}
          >
            <input
              type="text"
              maxLength={300}
              placeholder="Role summary (max 300 chars)"
              className={INPUT_CLASSES}
              {...createForm.register("description")}
            />
          </FormField>

          <FormField
            label="Required Skills (optional multi-select)"
            helperText="Hold Ctrl/Cmd to select multiple skills."
            error={createForm.formState.errors.required_skill_ids?.message}
          >
            <select
              multiple
              size={5}
              className={INPUT_CLASSES}
              {...createForm.register("required_skill_ids")}
            >
              {skills.map((skill) => (
                <option key={skill.id} value={skill.id}>
                  {skill.skill_name} ({skill.category})
                </option>
              ))}
            </select>
          </FormField>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
                {...createForm.register("is_active")}
              />
              <span>Active role</span>
            </label>

            <Button
              type="submit"
              isLoading={createMutation.isPending}
              disabled={createMutation.isPending}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Create Career Role</span>
            </Button>
          </div>
        </form>
      </Card>

      {/* Edit Panel */}
      {editingRole && (
        <Card className="border-blue-200 bg-blue-50/30 p-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Editing Career Role: {editingRole.role_name}
              </h3>
              <p className="font-mono text-xs text-slate-500">
                Slug: {editingRole.slug}
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setEditingRole(null)}
            >
              Cancel
            </Button>
          </div>

          <form
            onSubmit={editForm.handleSubmit(handleUpdate)}
            className="mt-4 space-y-4"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Role Name"
                required
                error={editForm.formState.errors.role_name?.message}
              >
                <input
                  type="text"
                  className={INPUT_CLASSES}
                  {...editForm.register("role_name")}
                />
              </FormField>

              <FormField
                label="Goal Skill"
                required
                error={editForm.formState.errors.goal_skill_id?.message}
              >
                <select
                  className={INPUT_CLASSES}
                  {...editForm.register("goal_skill_id")}
                >
                  <option value="">Select goal skill...</option>
                  {skills.map((skill) => (
                    <option key={skill.id} value={skill.id}>
                      {skill.skill_name} ({skill.category})
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <FormField
              label="Description (optional)"
              error={editForm.formState.errors.description?.message}
            >
              <input
                type="text"
                maxLength={300}
                className={INPUT_CLASSES}
                {...editForm.register("description")}
              />
            </FormField>

            <FormField label="Required Skills">
              <select
                multiple
                size={5}
                className={INPUT_CLASSES}
                {...editForm.register("required_skill_ids")}
              >
                {skills.map((skill) => (
                  <option key={skill.id} value={skill.id}>
                    {skill.skill_name} ({skill.category})
                  </option>
                ))}
              </select>
            </FormField>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                  {...editForm.register("is_active")}
                />
                <span>Active role</span>
              </label>

              <Button
                type="submit"
                isLoading={updateMutation.isPending}
                disabled={updateMutation.isPending}
              >
                Save Role Changes
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Roles Table */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h3 className="text-sm font-semibold text-slate-900">
            {canReadRolesList
              ? `Active Career Roles (${listedRoles.length})`
              : `Session-Created Roles (${listedRoles.length})`}
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Goal Skill</th>
                <th className="px-4 py-3">Required Skills</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {listedRoles.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{r.role_name}</p>
                    <p className="font-mono text-xs text-slate-500">{r.slug}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700">
                    {r.goal_skill?.skill_name || r.goal_skill_id || "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {Array.isArray(r.required_skills)
                      ? `${r.required_skills.length} skill(s)`
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-2">
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => setEditingRole(r)}
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit
                      </Button>
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => setDeleteTarget(r)}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {listedRoles.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-6 text-center text-sm text-slate-500"
                  >
                    No career roles listed.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Career Role"
        description={
          deleteTarget
            ? `Delete career role "${deleteTarget.role_name}" (${deleteTarget.slug})?`
            : ""
        }
        confirmLabel="Delete Role"
        confirmVariant="danger"
        isLoading={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
