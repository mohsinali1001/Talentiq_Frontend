import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Play, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { useStartInterviewMutation } from "../hooks/useInterviews";
import {
  DIFFICULTY_LABELS,
  DIFFICULTY_OPTIONS,
  startInterviewFormSchema,
  toStartInterviewPayload,
} from "../schemas/interview.schema";

const INPUT_CLASSES =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-50";

export default function InterviewSetupForm() {
  const navigate = useNavigate();
  const toast = useToast();
  const startMutation = useStartInterviewMutation();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(startInterviewFormSchema),
    defaultValues: {
      target_role: "",
      skills_text: "",
      num_questions: 6,
      difficulty: "mixed",
    },
  });

  const busy = isSubmitting || startMutation.isPending;

  async function onSubmit(values) {
    setServerError("");
    try {
      const payload = toStartInterviewPayload(values);
      const session = await startMutation.mutateAsync(payload);

      if (!session?.id) {
        setServerError(
          "Interview session was created without a valid session identifier.",
        );
        return;
      }

      toast.success("Mock interview session started.");
      navigate(`/app/student/interviews/${encodeURIComponent(session.id)}`);
    } catch (err) {
      const mapped = applyServerValidationErrors(err, setError, [
        "target_role",
        "skills",
        "num_questions",
        "difficulty",
      ]);
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to start mock interview session.";
      if (!mapped) {
        setServerError(message);
      } else {
        setServerError(message);
      }
      toast.error(message);
    }
  }

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Configure Mock Interview
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Enter your target role, focus skills, question count, and preferred
            difficulty level supported by the backend session generator.
          </p>
        </div>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <FormField
          id="target_role"
          label="Target Role"
          required
          helperText="Role you are practicing for (2–120 characters), e.g., Backend Engineer or Data Analyst."
          error={errors.target_role?.message}
        >
          <input
            id="target_role"
            type="text"
            disabled={busy}
            placeholder="e.g., Backend Software Engineer"
            className={INPUT_CLASSES}
            {...register("target_role")}
          />
        </FormField>

        <FormField
          id="skills_text"
          label="Focus Skills (optional)"
          helperText="Enter comma- or newline-separated skills to tailor technical interview questions."
          error={errors.skills_text?.message || errors.skills?.message}
        >
          <textarea
            id="skills_text"
            rows={3}
            disabled={busy}
            placeholder="e.g., Python, FastAPI, PostgreSQL, REST APIs"
            className={INPUT_CLASSES}
            {...register("skills_text")}
          />
        </FormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="num_questions"
            label="Number of Questions"
            required
            helperText="Supported range: 3 to 12 questions (default: 6)."
            error={errors.num_questions?.message}
          >
            <input
              id="num_questions"
              type="number"
              min={3}
              max={12}
              step={1}
              disabled={busy}
              className={INPUT_CLASSES}
              {...register("num_questions")}
            />
          </FormField>

          <FormField
            id="difficulty"
            label="Difficulty"
            required
            helperText="Choose from backend-supported difficulty options."
            error={errors.difficulty?.message}
          >
            <select
              id="difficulty"
              disabled={busy}
              className={INPUT_CLASSES}
              {...register("difficulty")}
            >
              {DIFFICULTY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {DIFFICULTY_LABELS[option]}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="flex items-center justify-end border-t border-slate-200 pt-4">
          <Button type="submit" isLoading={busy} disabled={busy}>
            <Play className="h-4 w-4" aria-hidden="true" />
            <span>{busy ? "Starting interview..." : "Start Mock Interview"}</span>
          </Button>
        </div>
      </form>
    </Card>
  );
}
