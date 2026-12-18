import { ArrowRight, Copy } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

export default function ExtractedResumeText({
  extractedText,
  onUseInAts,
}) {
  const toast = useToast();

  if (!extractedText) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(extractedText);
      toast.success("Copied", "Extracted resume text copied to clipboard.");
    } catch {
      toast.error("Copy failed", "Unable to access clipboard.");
    }
  }

  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Extracted raw resume text
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {extractedText.length.toLocaleString()} characters extracted. Review
            or copy before reusing in ATS scoring.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" size="sm" variant="secondary" onClick={handleCopy}>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy text
          </Button>

          {onUseInAts && (
            <Button type="button" size="sm" onClick={onUseInAts}>
              <span>Use in ATS Scorer</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>

      <pre className="mt-4 max-h-96 overflow-y-auto whitespace-pre-wrap break-words rounded-lg border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs leading-5 text-slate-800">
        {extractedText}
      </pre>
    </Card>
  );
}
