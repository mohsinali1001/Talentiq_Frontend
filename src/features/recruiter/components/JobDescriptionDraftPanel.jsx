import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { normalizeApiError } from "../../../lib/api/errors";
import { useGenerateJobDescriptionMutation } from "../hooks/useRecruiter";
import {
  jobDescriptionDraftFormSchema,
  toJobDescriptionDraftPayload,
} from "../schemas/recruiter.schema";

const INPUT_CLASSES =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

export default function JobDescriptionDraftPanel({
  titleValue = "",
  companyNameValue = "",
  skillsTextValue = "",
  remoteTypeValue = "Hybrid",
  onApplyDraft,
}) {
  const toast = useToast();
  const draftMutation = useGenerateJobDescriptionMutation();

  const [experienceLevel, setExperienceLevel] = useState("Junior / Mid-Level");
  const [remoteLabel, setRemoteLabel] = useState(remoteTypeValue || "Hybrid");
  const [draftError, setDraftError] = useState("");
  const [draftResult, setDraftResult] = useState(null);

  async function handleGenerate() {
    setDraftError("");

    const parsed = jobDescriptionDraftFormSchema.safeParse({
      title: titleValue,
      company_name: companyNameValue,
      skills_text: skillsTextValue,
      experience_level: experienceLevel,
      remote_type: remoteLabel,
    });

    if (!parsed.success) {
      setDraftError(
        parsed.error.issues[0]?.message ||
          "Provide job title, company name, and at least one required skill first.",
      );
      return;
    }

    try {
      const payload = toJobDescriptionDraftPayload(parsed.data);
      const data = await draftMutation.mutateAsync(payload);
      setDraftResult(data);
      toast.success("AI job description draft ready for review.");
    } catch (err) {
      const message =
        err?.normalized?.message ||
        normalizeApiError(err).message ||
        "Unable to generate job description draft.";
      setDraftError(message);
      toast.error(message);
    }
  }

  return (
    <Card className="border-blue-200/80 bg-blue-50/40 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              AI Job Description Draft Assistant
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              Uses the Job Title, Company Name, and Required Skills fields below
              to generate an editable draft. Nothing is saved until you submit
              the job form.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <FormField
          id="draft_experience_level"
          label="Experience Level"
          helperText="Up to 60 characters"
        >
          <input
            id="draft_experience_level"
            type="text"
            maxLength={60}
            value={experienceLevel}
            onChange={(event) => setExperienceLevel(event.target.value)}
            className={INPUT_CLASSES}
          />
        </FormField>

        <FormField
          id="draft_remote_label"
          label="Arrangement Label"
          helperText="Up to 40 characters"
        >
          <input
            id="draft_remote_label"
            type="text"
            maxLength={40}
            value={remoteLabel}
            onChange={(event) => setRemoteLabel(event.target.value)}
            className={INPUT_CLASSES}
          />
        </FormField>

        <div className="flex items-end">
          <Button
            type="button"
            variant="secondary"
            className="w-full"
            isLoading={draftMutation.isPending}
            disabled={draftMutation.isPending}
            onClick={handleGenerate}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>
              {draftMutation.isPending ? "Generating..." : "Generate Draft"}
            </span>
          </Button>
        </div>
      </div>

      {draftError && (
        <p role="alert" className="mt-3 text-xs font-medium text-red-600">
          {draftError}
        </p>
      )}

      {draftResult?.description && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Generated Draft Preview (Not Saved Yet)
            </span>
            <Button
              type="button"
              size="sm"
              onClick={() => onApplyDraft?.(draftResult.description)}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Use Draft in Description</span>
            </Button>
          </div>
          <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-6 text-slate-700">
            {draftResult.description}
          </pre>
        </div>
      )}
    </Card>
  );
}
