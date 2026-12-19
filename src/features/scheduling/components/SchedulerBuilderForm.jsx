import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Cpu, Plus, Trash2 } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import { useSolveScheduleMutation } from "../hooks/useScheduling";
import {
  scheduleSolveFormSchema,
  toScheduleSolvePayload,
} from "../schemas/scheduling.schema";

const INPUT_CLASSES =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-50";

export default function SchedulerBuilderForm({ onSolved }) {
  const toast = useToast();
  const solveMutation = useSolveScheduleMutation();
  const [serverError, setServerError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(scheduleSolveFormSchema),
    defaultValues: {
      slot_order_text: "Mon 09:00, Mon 10:00, Mon 11:00",
      candidates: [
        {
          candidate_id: "cand-1",
          candidate_name: "",
          rank: 1,
          available_slots_text: "Mon 09:00, Mon 10:00",
          rounds_text: "technical",
        },
      ],
      interviewers: [
        {
          interviewer_id: "int-1",
          name: "",
          qualified_rounds_text: "technical",
          available_slots_text: "Mon 09:00, Mon 10:00",
        },
      ],
      rooms: [
        {
          room_id: "room-1",
          name: "Room A",
          available_slots_text: "Mon 09:00, Mon 10:00, Mon 11:00",
        },
      ],
    },
  });

  const candidatesArray = useFieldArray({ control, name: "candidates" });
  const interviewersArray = useFieldArray({ control, name: "interviewers" });
  const roomsArray = useFieldArray({ control, name: "rooms" });

  const busy = isSubmitting || solveMutation.isPending;

  async function onSubmit(values) {
    setServerError("");
    try {
      const payload = toScheduleSolvePayload(values);
      const result = await solveMutation.mutateAsync(payload);
      onSolved?.(result);
      if (result?.status === "solved") {
        toast.success(
          `Solved schedule with ${result.scheduled_count} conflict-free assignment(s).`,
        );
      } else {
        toast.info("Solver returned unsatisfiable constraints.");
      }
    } catch (err) {
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to solve interview schedule.";
      setServerError(message);
      toast.error(message);
    }
  }

  return (
    <Card className="p-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          CSP Schedule Inputs
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Define ordered time slots, candidate availability/rounds, qualified
          interviewers, and rooms. The backend backtracking solver computes
          conflict-free assignments.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-6" noValidate>
        <FormField
          id="slot_order_text"
          label="Ordered Time Slots"
          required
          helperText="Comma-separated ordered slot labels (e.g., Mon 09:00, Mon 10:00, Tue 14:00)."
          error={errors.slot_order_text?.message}
        >
          <input
            id="slot_order_text"
            type="text"
            disabled={busy}
            className={INPUT_CLASSES}
            {...register("slot_order_text")}
          />
        </FormField>

        {/* Candidates */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900">
              Candidates ({candidatesArray.fields.length})
            </h3>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() =>
                candidatesArray.append({
                  candidate_id: `cand-${candidatesArray.fields.length + 1}`,
                  candidate_name: "",
                  rank: candidatesArray.fields.length + 1,
                  available_slots_text: "",
                  rounds_text: "technical",
                })
              }
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Candidate
            </Button>
          </div>

          <div className="space-y-3">
            {candidatesArray.fields.map((field, index) => (
              <div
                key={field.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Candidate #{index + 1}
                  </span>
                  {candidatesArray.fields.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={busy}
                      onClick={() => candidatesArray.remove(index)}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                      Remove
                    </Button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <FormField
                    label="Candidate ID"
                    required
                    error={errors.candidates?.[index]?.candidate_id?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      className={INPUT_CLASSES}
                      {...register(`candidates.${index}.candidate_id`)}
                    />
                  </FormField>

                  <FormField
                    label="Candidate Name"
                    required
                    error={errors.candidates?.[index]?.candidate_name?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      placeholder="Full name or label"
                      className={INPUT_CLASSES}
                      {...register(`candidates.${index}.candidate_name`)}
                    />
                  </FormField>

                  <FormField
                    label="Priority Rank (1–1000)"
                    required
                    error={errors.candidates?.[index]?.rank?.message}
                  >
                    <input
                      type="number"
                      min={1}
                      max={1000}
                      step={1}
                      disabled={busy}
                      className={INPUT_CLASSES}
                      {...register(`candidates.${index}.rank`)}
                    />
                  </FormField>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <FormField
                    label="Available Slots (comma-separated)"
                    required
                    error={errors.candidates?.[index]?.available_slots_text?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      placeholder="Mon 09:00, Mon 10:00"
                      className={INPUT_CLASSES}
                      {...register(`candidates.${index}.available_slots_text`)}
                    />
                  </FormField>

                  <FormField
                    label="Required Rounds (comma-separated)"
                    required
                    error={errors.candidates?.[index]?.rounds_text?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      placeholder="technical, hr"
                      className={INPUT_CLASSES}
                      {...register(`candidates.${index}.rounds_text`)}
                    />
                  </FormField>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interviewers */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900">
              Interviewers ({interviewersArray.fields.length})
            </h3>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() =>
                interviewersArray.append({
                  interviewer_id: `int-${interviewersArray.fields.length + 1}`,
                  name: "",
                  qualified_rounds_text: "technical",
                  available_slots_text: "",
                })
              }
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Interviewer
            </Button>
          </div>

          <div className="space-y-3">
            {interviewersArray.fields.map((field, index) => (
              <div
                key={field.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Interviewer #{index + 1}
                  </span>
                  {interviewersArray.fields.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={busy}
                      onClick={() => interviewersArray.remove(index)}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                      Remove
                    </Button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <FormField
                    label="Interviewer ID"
                    required
                    error={errors.interviewers?.[index]?.interviewer_id?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      className={INPUT_CLASSES}
                      {...register(`interviewers.${index}.interviewer_id`)}
                    />
                  </FormField>

                  <FormField
                    label="Interviewer Name"
                    required
                    error={errors.interviewers?.[index]?.name?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      placeholder="Interviewer name"
                      className={INPUT_CLASSES}
                      {...register(`interviewers.${index}.name`)}
                    />
                  </FormField>

                  <FormField
                    label="Qualified Rounds (comma-separated)"
                    required
                    error={errors.interviewers?.[index]?.qualified_rounds_text?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      placeholder="technical, hr"
                      className={INPUT_CLASSES}
                      {...register(`interviewers.${index}.qualified_rounds_text`)}
                    />
                  </FormField>

                  <FormField
                    label="Available Slots (comma-separated)"
                    required
                    error={errors.interviewers?.[index]?.available_slots_text?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      placeholder="Mon 09:00, Mon 10:00"
                      className={INPUT_CLASSES}
                      {...register(`interviewers.${index}.available_slots_text`)}
                    />
                  </FormField>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rooms */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900">
              Rooms ({roomsArray.fields.length})
            </h3>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() =>
                roomsArray.append({
                  room_id: `room-${roomsArray.fields.length + 1}`,
                  name: "",
                  available_slots_text: "",
                })
              }
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Room
            </Button>
          </div>

          <div className="space-y-3">
            {roomsArray.fields.map((field, index) => (
              <div
                key={field.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Room #{index + 1}
                  </span>
                  {roomsArray.fields.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={busy}
                      onClick={() => roomsArray.remove(index)}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                      Remove
                    </Button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <FormField
                    label="Room ID"
                    required
                    error={errors.rooms?.[index]?.room_id?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      className={INPUT_CLASSES}
                      {...register(`rooms.${index}.room_id`)}
                    />
                  </FormField>

                  <FormField
                    label="Room Name"
                    required
                    error={errors.rooms?.[index]?.name?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      placeholder="Room A / Virtual Room 1"
                      className={INPUT_CLASSES}
                      {...register(`rooms.${index}.name`)}
                    />
                  </FormField>

                  <FormField
                    label="Available Slots (comma-separated)"
                    required
                    error={errors.rooms?.[index]?.available_slots_text?.message}
                  >
                    <input
                      type="text"
                      disabled={busy}
                      placeholder="Mon 09:00, Mon 10:00"
                      className={INPUT_CLASSES}
                      {...register(`rooms.${index}.available_slots_text`)}
                    />
                  </FormField>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-200 pt-4">
          <Button type="submit" isLoading={busy} disabled={busy}>
            <Cpu className="h-4 w-4" aria-hidden="true" />
            <span>{busy ? "Solving constraints..." : "Run CSP Scheduler"}</span>
          </Button>
        </div>
      </form>
    </Card>
  );
}
