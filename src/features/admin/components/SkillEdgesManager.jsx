import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { GitBranch, Trash2 } from "lucide-react";
import { z } from "zod";
import { useToast } from "../../../app/providers/toastContext";
import ConfirmDialog from "../../../components/shared/ConfirmDialog";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import {
  useCreateSkillEdgeMutation,
  useDeleteSkillEdgeMutation,
} from "../hooks/useAdmin";
import { UUID_SCHEMA, skillEdgeCreateSchema } from "../schemas/admin.schema";

const INPUT_CLASSES =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

export default function SkillEdgesManager({ skills = [] }) {
  const toast = useToast();
  const createEdgeMutation = useCreateSkillEdgeMutation();
  const deleteEdgeMutation = useDeleteSkillEdgeMutation();

  const [sessionEdges, setSessionEdges] = useState([]);
  const [deleteTargetId, setDeleteTargetId] = useState("");
  const [edgeError, setEdgeError] = useState("");

  const createForm = useForm({
    resolver: zodResolver(skillEdgeCreateSchema),
    defaultValues: {
      from_skill_id: "",
      to_skill_id: "",
    },
  });

  const deleteByIdForm = useForm({
    resolver: zodResolver(z.object({ edge_id: UUID_SCHEMA })),
    defaultValues: { edge_id: "" },
  });

  const skillById = new Map(skills.map((s) => [s.id, s]));

  async function handleCreateEdge(values) {
    setEdgeError("");
    try {
      const created = await createEdgeMutation.mutateAsync(values);
      if (created?.id) {
        setSessionEdges((prev) => [created, ...prev]);
      }
      createForm.reset({ from_skill_id: "", to_skill_id: "" });
      toast.success("Prerequisite skill edge created.");
    } catch (err) {
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to create skill edge.";
      setEdgeError(message);
      toast.error(message);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTargetId) return;
    try {
      await deleteEdgeMutation.mutateAsync(deleteTargetId);
      setSessionEdges((prev) => prev.filter((e) => e.id !== deleteTargetId));
      deleteByIdForm.reset({ edge_id: "" });
      setDeleteTargetId("");
      toast.success("Skill edge deleted.");
    } catch (err) {
      toast.error(
        err?.normalized?.message ||
          normalizeApiError(err).message ||
          "Unable to delete skill edge.",
      );
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-600">
        Backend note: The API provides <code className="font-mono">POST /admin/skill-edges</code>{" "}
        and <code className="font-mono">DELETE /admin/skill-edges/&#123;edge_id&#125;</code>{" "}
        with cycle detection, but exposes no <code className="font-mono">GET</code>{" "}
        endpoint to list existing edges. Edges created in this session appear
        below; existing edges can also be deleted by UUID.
      </Card>

      <Card className="p-6">
        <h2 className="text-base font-semibold text-slate-900">
          Create Prerequisite Skill Edge
        </h2>

        {edgeError && (
          <div
            role="alert"
            className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {edgeError}
          </div>
        )}

        <form
          onSubmit={createForm.handleSubmit(handleCreateEdge)}
          className="mt-4 grid gap-4 sm:grid-cols-3"
          noValidate
        >
          <FormField
            label="Prerequisite (From Skill)"
            required
            error={createForm.formState.errors.from_skill_id?.message}
          >
            <select
              className={INPUT_CLASSES}
              {...createForm.register("from_skill_id")}
            >
              <option value="">Select prerequisite skill...</option>
              {skills.map((skill) => (
                <option key={skill.id} value={skill.id}>
                  {skill.skill_name} ({skill.category})
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            label="Unlocked (To Skill)"
            required
            error={createForm.formState.errors.to_skill_id?.message}
          >
            <select
              className={INPUT_CLASSES}
              {...createForm.register("to_skill_id")}
            >
              <option value="">Select target skill...</option>
              {skills.map((skill) => (
                <option key={skill.id} value={skill.id}>
                  {skill.skill_name} ({skill.category})
                </option>
              ))}
            </select>
          </FormField>

          <div className="flex items-end">
            <Button
              type="submit"
              className="w-full"
              isLoading={createEdgeMutation.isPending}
              disabled={createEdgeMutation.isPending}
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              <span>Add Edge</span>
            </Button>
          </div>
        </form>
      </Card>

      {sessionEdges.length > 0 && (
        <Card className="p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Edges Created in This Session ({sessionEdges.length})
          </h3>
          <div className="divide-y divide-slate-200">
            {sessionEdges.map((edge) => {
              const fromSkill = skillById.get(edge.from_skill_id);
              const toSkill = skillById.get(edge.to_skill_id);
              return (
                <div
                  key={edge.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-sm"
                >
                  <div>
                    <span className="font-medium text-slate-900">
                      {fromSkill?.skill_name || edge.from_skill_id}
                    </span>
                    <span className="mx-2 text-slate-400">→</span>
                    <span className="font-medium text-slate-900">
                      {toSkill?.skill_name || edge.to_skill_id}
                    </span>
                    <p className="font-mono text-xs text-slate-500">
                      Edge ID: {edge.id}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => setDeleteTargetId(edge.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Delete
                  </Button>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <Card className="p-6">
        <h3 className="text-sm font-semibold text-slate-900">
          Delete Existing Skill Edge by UUID
        </h3>
        <form
          onSubmit={deleteByIdForm.handleSubmit((vals) =>
            setDeleteTargetId(vals.edge_id),
          )}
          className="mt-3 flex flex-wrap items-end gap-3"
          noValidate
        >
          <div className="min-w-[16rem] flex-1">
            <FormField
              label="Edge UUID"
              required
              error={deleteByIdForm.formState.errors.edge_id?.message}
            >
              <input
                type="text"
                placeholder="00000000-0000-0000-0000-000000000000"
                className={INPUT_CLASSES}
                {...deleteByIdForm.register("edge_id")}
              />
            </FormField>
          </div>
          <Button type="submit" variant="danger">
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Delete Edge</span>
          </Button>
        </form>
      </Card>

      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Delete Skill Edge"
        description={`Remove prerequisite skill edge "${deleteTargetId}"?`}
        confirmLabel="Delete Edge"
        confirmVariant="danger"
        isLoading={deleteEdgeMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTargetId("")}
      />
    </div>
  );
}
