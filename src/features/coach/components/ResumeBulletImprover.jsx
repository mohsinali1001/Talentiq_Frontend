import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, Copy, RotateCcw, Sparkles } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { applyServerValidationErrors } from "../../../lib/utils/formErrors";
import { useImproveBulletMutation } from "../hooks/useCoach";
import { bulletImproveSchema } from "../schemas/coach.schema";

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function ResumeBulletImprover() {
  const toast = useToast();
  const improveMutation = useImproveBulletMutation();

  const [serverError, setServerError] = useState("");
  const [result, setResult] = useState(null);
  const [localDraft, setLocalDraft] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bulletImproveSchema),
    defaultValues: {
      bullet: "",
      target_role: "",
    },
  });

  const watchedBullet = useWatch({ control, name: "bullet" }) || "";
  const bulletLength = watchedBullet.length;

  async function onSubmit(values) {
    setServerError("");

    try {
      const data = await improveMutation.mutateAsync({
        bullet: values.bullet,
        target_role: values.target_role.trim(),
      });
      setResult(data);
      toast.success(
        "Bullet options generated",
        "Review the suggested rewrites below before copying.",
      );
    } catch (error) {
      const message = applyServerValidationErrors(error, setError, [
        "bullet",
        "target_role",
      ]);
      setServerError(message);
    }
  }

  async function handleCopy(label, text) {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied", `${label} copied to clipboard.`);
    } catch {
      toast.error("Copy failed", "Unable to access clipboard.");
    }
  }

  function handleReset() {
    setServerError("");
    reset({ bullet: "", target_role: "" });
    setResult(null);
  }

  const options = Array.isArray(result?.improved_options)
    ? result.improved_options
    : [];

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-sm text-amber-950">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
        <p>
          Review AI-generated resume content for accuracy before adding it to
          your resume. Suggestions are never applied automatically.
        </p>
      </div>

      <Card className="p-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Improve a resume bullet
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Enter your existing bullet point and target role to generate
            action-oriented rewrites.
          </p>
        </div>

        {serverError && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-5" noValidate>
          <FormField
            id="bullet-target-role"
            label="Target role"
            required
            helperText="2 to 120 characters"
            error={errors.target_role?.message}
          >
            <input
              id="bullet-target-role"
              type="text"
              maxLength={120}
              disabled={improveMutation.isPending}
              placeholder="e.g. Backend Software Engineer"
              {...register("target_role")}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField
            id="bullet-original"
            label="Original resume bullet"
            required
            helperText={`${bulletLength} / 500 characters (minimum 10)`}
            error={errors.bullet?.message}
          >
            <textarea
              id="bullet-original"
              rows={4}
              maxLength={500}
              disabled={improveMutation.isPending}
              placeholder="Paste one resume bullet you want to improve."
              {...register("bullet")}
              className={INPUT_CLASS}
            />
          </FormField>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <Button
              type="button"
              variant="secondary"
              disabled={improveMutation.isPending}
              onClick={handleReset}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </Button>
            <Button type="submit" isLoading={improveMutation.isPending}>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {improveMutation.isPending ? "Improving..." : "Improve bullet"}
            </Button>
          </div>
        </form>
      </Card>

      {result && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="h-fit p-6">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Original bullet
                </h3>
                {result.target_role && (
                  <p className="text-xs text-slate-500">
                    Target role: {result.target_role}
                  </p>
                )}
              </div>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => handleCopy("Original bullet", result.original)}
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy original
              </Button>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">
              {result.original}
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <h3 className="text-base font-semibold text-slate-900">
                Suggested rewrites ({options.length})
              </h3>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                disabled={improveMutation.isPending}
                onClick={handleSubmit(onSubmit)}
              >
                Try again
              </Button>
            </div>

            {options.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">
                No improved options were returned by the server.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {options.map((optionText, index) => (
                  <li
                    key={`${index}-${optionText.slice(0, 24)}`}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <p className="text-sm leading-6 text-slate-900">
                      {optionText}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        onClick={() =>
                          handleCopy(`Option ${index + 1}`, optionText)
                        }
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy improved
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => setLocalDraft(optionText)}
                      >
                        <span>Copy to local draft</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}

      {/* Explicit Local Editable Draft Scratchpad */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Editable local bullet draft
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Optional scratchpad for refining a selected rewrite before
              copying it into your own resume document. Not saved to your
              profile.
            </p>
          </div>
          {localDraft && (
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => handleCopy("Draft bullet", localDraft)}
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy draft
            </Button>
          )}
        </div>
        <textarea
          rows={3}
          value={localDraft}
          onChange={(event) => setLocalDraft(event.target.value)}
          placeholder="Click 'Copy to local draft' on any suggestion above, or edit here manually..."
          aria-label="Editable local bullet draft"
          className="mt-4 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </Card>
    </div>
  );
}
