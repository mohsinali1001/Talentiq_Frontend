import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { LoadingOverlay } from "../../../components/ui/Loader";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import {
  submitAnswerFormSchema,
  submitAnswerPayloadSchema,
} from "../schemas/interview.schema";

export default function InterviewAnswerForm({
  questionId,
  isSubmittingAnswer = false,
  onSubmitAnswer,
}) {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(submitAnswerFormSchema),
    defaultValues: {
      answer_text: "",
    },
  });

  const answerValue = useWatch({ control, name: "answer_text" }) ?? "";
  const busy = isSubmitting || isSubmittingAnswer;

  async function onSubmit(values) {
    setServerError("");
    try {
      const payload = submitAnswerPayloadSchema.parse({
        question_id: questionId,
        answer_text: values.answer_text,
      });
      await onSubmitAnswer(payload);
    } catch (err) {
      const mapped = applyServerValidationErrors(err, setError, [
        "answer_text",
        "question_id",
      ]);
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to submit your interview answer.";
      if (!mapped || errors.answer_text?.message !== message) {
        setServerError(message);
      }
    }
  }

  return (
    <LoadingOverlay active={busy} label="Evaluating your answer">
      <Card className="p-6">
        {serverError && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <FormField
            id={`answer-${questionId}`}
            label="Your Answer"
            required
            helperText="Structure your response clearly with concrete examples, reasoning, and outcomes."
            error={errors.answer_text?.message}
          >
            <textarea
              id={`answer-${questionId}`}
              rows={6}
              maxLength={10000}
              disabled={busy}
              placeholder="Write your response here..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-50"
              {...register("answer_text")}
            />
          </FormField>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              {answerValue.length.toLocaleString()} / 10,000 characters
            </span>

            <Button type="submit" isLoading={busy} disabled={busy}>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{busy ? "Evaluating answer..." : "Submit Answer"}</span>
            </Button>
          </div>
        </form>
      </Card>
    </LoadingOverlay>
  );
}
