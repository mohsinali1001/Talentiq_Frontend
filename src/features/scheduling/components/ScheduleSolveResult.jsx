import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, CheckCircle2, Save } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import { useSaveScheduleMutation } from "../hooks/useScheduling";
import {
  scheduleSaveFormSchema,
  toScheduleSavePayload,
} from "../schemas/scheduling.schema";

export default function ScheduleSolveResult({
  solveResult,
  jobs = [],
  onSaved,
}) {
  const toast = useToast();
  const saveMutation = useSaveScheduleMutation();
  const [saveError, setSaveError] = useState("");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(scheduleSaveFormSchema),
    defaultValues: {
      title: "",
      job_id: "",
    },
  });

  if (!solveResult) return null;

  const isSolved = solveResult.status === "solved";
  const assignments = Array.isArray(solveResult.assignments)
    ? solveResult.assignments
    : [];
  const busy = isSubmitting || saveMutation.isPending;

  async function onSave(values) {
    if (assignments.length === 0) return;
    setSaveError("");
    setSavedSuccess(false);

    try {
      const payload = toScheduleSavePayload(values, assignments);
      await saveMutation.mutateAsync(payload);
      setSavedSuccess(true);
      reset({ title: "", job_id: "" });
      toast.success("Interview schedule saved.");
      onSaved?.();
    } catch (err) {
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to save interview schedule.";
      setSaveError(message);
      toast.error(message);
    }
  }

  return (
    <Card className="p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              isSolved
                ? "bg-emerald-50 text-emerald-600"
                : "bg-amber-50 text-amber-600"
            }`}
          >
            {isSolved ? (
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Solver Status: {isSolved ? "Solved" : "Unsatisfiable"}
            </h2>
            {solveResult.reason && (
              <p className="mt-1 text-sm text-amber-800">{solveResult.reason}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-slate-600">
          {typeof solveResult.scheduled_count === "number" && (
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium">
              Scheduled: {solveResult.scheduled_count} /{" "}
              {solveResult.total_required ?? solveResult.scheduled_count}
            </span>
          )}
          {typeof solveResult.conflicts === "number" && (
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium">
              Conflicts: {solveResult.conflicts}
            </span>
          )}
          {typeof solveResult.solve_ms === "number" && (
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium">
              Solve time: {solveResult.solve_ms} ms
            </span>
          )}
        </div>
      </div>

      {assignments.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">Slot</th>
                  <th className="px-4 py-2.5">Round</th>
                  <th className="px-4 py-2.5">Candidate</th>
                  <th className="px-4 py-2.5">Rank</th>
                  <th className="px-4 py-2.5">Interviewer</th>
                  <th className="px-4 py-2.5">Room</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {assignments.map((item, idx) => (
                  <tr key={`${item.candidate_id}-${item.round}-${idx}`}>
                    <td className="px-4 py-2.5 font-medium text-slate-900">
                      {item.slot}
                    </td>
                    <td className="px-4 py-2.5 capitalize text-slate-700">
                      {item.round}
                    </td>
                    <td className="px-4 py-2.5 text-slate-900">
                      {item.candidate_name}
                      <span className="ml-1.5 font-mono text-xs text-slate-400">
                        ({item.candidate_id})
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">#{item.rank}</td>
                    <td className="px-4 py-2.5 text-slate-700">
                      {item.interviewer_name}
                    </td>
                    <td className="px-4 py-2.5 text-slate-700">
                      {item.room_name}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form
            onSubmit={handleSubmit(onSave)}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-4"
            noValidate
          >
            <h3 className="text-sm font-semibold text-slate-900">
              Save Reviewed Schedule
            </h3>

            {saveError && (
              <p role="alert" className="text-xs font-medium text-red-600">
                {saveError}
              </p>
            )}
            {savedSuccess && (
              <p className="text-xs font-medium text-emerald-700">
                Schedule persisted to backend and added to Saved Schedules below.
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                id="schedule_title"
                label="Schedule Title"
                required
                error={errors.title?.message}
              >
                <input
                  id="schedule_title"
                  type="text"
                  disabled={busy}
                  placeholder="e.g., Backend Engineer Technical Rounds"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  {...register("title")}
                />
              </FormField>

              <FormField
                id="schedule_job_id"
                label="Associated Job (optional)"
                error={errors.job_id?.message}
              >
                <select
                  id="schedule_job_id"
                  disabled={busy}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  {...register("job_id")}
                >
                  <option value="">None / General</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title} ({job.company_name})
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className="flex justify-end">
              <Button type="submit" isLoading={busy} disabled={busy}>
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>{busy ? "Saving..." : "Save Schedule"}</span>
              </Button>
            </div>
          </form>
        </>
      )}
    </Card>
  );
}
