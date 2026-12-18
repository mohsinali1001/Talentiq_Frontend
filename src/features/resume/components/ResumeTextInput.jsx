import { useState } from "react";
import { RotateCcw } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import FormField from "../../../components/ui/FormField";
import { resumeTextParseSchema } from "../schemas/resume.schema";

export default function ResumeTextInput({
  value,
  onChange,
  onClear,
  onParse,
  isPending,
  serverError,
}) {
  const [validationError, setValidationError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setValidationError("");

    const parsed = resumeTextParseSchema.safeParse({ resume_text: value });
    if (!parsed.success) {
      setValidationError(
        parsed.error.issues[0]?.message || "Invalid resume text.",
      );
      return;
    }

    onParse(parsed.data.resume_text);
  }

  return (
    <Card className="p-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Paste resume text
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Paste plain resume text (30 to 100,000 characters) to extract contact
          info, detected skills, and resume sections.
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

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <FormField
          id="raw-resume-text"
          label="Resume text"
          required
          helperText={`${value.length.toLocaleString()} / 100,000 characters (minimum 30)`}
          error={validationError}
        >
          <textarea
            id="raw-resume-text"
            rows={10}
            value={value}
            disabled={isPending}
            onChange={(event) => {
              setValidationError("");
              onChange(event.target.value);
            }}
            placeholder="Paste your resume text here..."
            className="w-full rounded-lg border border-slate-200 bg-white p-3.5 text-sm leading-6 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </FormField>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
          <Button
            type="button"
            variant="secondary"
            disabled={!value || isPending}
            onClick={() => {
              setValidationError("");
              onClear();
            }}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Clear text
          </Button>
          <Button type="submit" isLoading={isPending} disabled={!value.trim()}>
            {isPending ? "Parsing text..." : "Parse resume text"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
