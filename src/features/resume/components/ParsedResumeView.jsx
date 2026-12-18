import { AlertCircle, Copy, FileSearch } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

const SECTION_LABELS = {
  education: "Education",
  experience: "Work Experience",
  projects: "Projects",
  certifications: "Certifications",
};

export default function ParsedResumeView({ parsed, onReset }) {
  const toast = useToast();
  if (!parsed) return null;

  const skills = Array.isArray(parsed.skills) ? parsed.skills : [];
  const sectionEntries =
    parsed.sections && typeof parsed.sections === "object"
      ? Object.entries(parsed.sections).filter(([, body]) =>
          Boolean(body && String(body).trim()),
        )
      : [];

  async function handleCopyText(label, text) {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied", `${label} copied to clipboard.`);
    } catch {
      toast.error("Copy failed", "Unable to access clipboard.");
    }
  }

  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <FileSearch className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900">
              Parsed resume information
            </h2>
          </div>
          {parsed.filename && (
            <p className="mt-1 text-xs text-slate-500">
              Source file: {parsed.filename}
            </p>
          )}
        </div>

        {onReset && (
          <Button type="button" size="sm" variant="secondary" onClick={onReset}>
            Parse another resume
          </Button>
        )}
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
        <p>
          AI-extracted resume information may contain errors. Review the
          extracted content before using it.
        </p>
      </div>

      {/* Contact / Header summary */}
      {(parsed.name || parsed.email || parsed.phone) && (
        <dl className="mt-5 grid gap-4 rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-sm sm:grid-cols-3">
          {parsed.name && (
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Detected name
              </dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {parsed.name}
              </dd>
            </div>
          )}
          {parsed.email && (
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Email
              </dt>
              <dd className="mt-1 break-all text-slate-800">{parsed.email}</dd>
            </div>
          )}
          {parsed.phone && (
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Phone
              </dt>
              <dd className="mt-1 text-slate-800">{parsed.phone}</dd>
            </div>
          )}
        </dl>
      )}

      {/* Detected Skills */}
      <div className="mt-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
            Detected skills ({parsed.skills_count ?? skills.length})
          </h3>
          {skills.length > 0 && (
            <button
              type="button"
              onClick={() =>
                handleCopyText("Detected skills", skills.join(", "))
              }
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy skills
            </button>
          )}
        </div>

        {skills.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">
            No skills from the parser dictionary were detected.
          </p>
        ) : (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Extracted Sections */}
      {sectionEntries.length > 0 && (
        <div className="mt-6 space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
            Detected sections
          </h3>
          {sectionEntries.map(([sectionKey, content]) => (
            <div
              key={sectionKey}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <h4 className="text-sm font-semibold text-slate-900">
                  {SECTION_LABELS[sectionKey] || sectionKey}
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText(
                      SECTION_LABELS[sectionKey] || sectionKey,
                      content,
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </button>
              </div>
              <pre className="mt-2.5 whitespace-pre-wrap break-words font-sans text-xs leading-5 text-slate-700">
                {content}
              </pre>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
