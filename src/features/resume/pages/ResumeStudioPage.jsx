import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BarChart3, Sparkles } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import PageHeader from "../../../components/shared/PageHeader";
import Button from "../../../components/ui/Button";
import ExtractedResumeText from "../components/ExtractedResumeText";
import ParsedResumeView from "../components/ParsedResumeView";
import ResumeTextInput from "../components/ResumeTextInput";
import ResumeUpload from "../components/ResumeUpload";
import {
  useParseResumePdfMutation,
  useParseResumeTextMutation,
} from "../hooks/useResume";

export default function ResumeStudioPage() {
  const navigate = useNavigate();
  const toast = useToast();

  const pdfMutation = useParseResumePdfMutation();
  const textMutation = useParseResumeTextMutation();

  const [mode, setMode] = useState("pdf");
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawTextInput, setRawTextInput] = useState("");
  const [pdfError, setPdfError] = useState("");
  const [textError, setTextError] = useState("");
  const [parseOutput, setParseOutput] = useState(null);

  const isPending = pdfMutation.isPending || textMutation.isPending;

  async function handleParsePdf() {
    if (!selectedFile) return;
    setPdfError("");

    try {
      const data = await pdfMutation.mutateAsync(selectedFile);
      setParseOutput({
        parsed: data?.parsed || null,
        extractedText: data?.extracted_text || "",
      });
      toast.success("PDF parsed", "Your resume text and sections are ready.");
    } catch (error) {
      setPdfError(
        error?.normalized?.message ||
          error?.message ||
          "Unable to parse the uploaded PDF file.",
      );
    }
  }

  async function handleParseText(resumeText) {
    setTextError("");

    try {
      const parsed = await textMutation.mutateAsync({
        resume_text: resumeText,
      });
      setParseOutput({
        parsed,
        extractedText: resumeText,
      });
      toast.success("Resume parsed", "Structured resume sections extracted.");
    } catch (error) {
      setTextError(
        error?.normalized?.message ||
          error?.message ||
          "Unable to parse the pasted resume text.",
      );
    }
  }

  function handleResetResult() {
    setParseOutput(null);
    setPdfError("");
    setTextError("");
  }

  function handleUseInAts() {
    if (!parseOutput?.extractedText) return;
    navigate("/app/resume/ats-score", {
      state: { resumeText: parseOutput.extractedText },
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Resume Studio"
        description="Upload a PDF resume or paste plain text to inspect extracted sections and prepare for ATS scoring."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link to="/app/resume/bullet-improver">
              <Button variant="secondary">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Bullet Improver
              </Button>
            </Link>
            <Link to="/app/resume/ats-score">
              <Button variant="secondary">
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                ATS Scorer
              </Button>
            </Link>
          </div>
        }
      />

      {/* Mode Switcher */}
      <div
        className="inline-flex rounded-xl border border-slate-200 bg-white p-1"
        role="tablist"
        aria-label="Resume parsing input mode"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "pdf"}
          disabled={isPending}
          onClick={() => setMode("pdf")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            mode === "pdf"
              ? "bg-blue-600 text-white"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Upload PDF
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "text"}
          disabled={isPending}
          onClick={() => setMode("text")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            mode === "text"
              ? "bg-blue-600 text-white"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Paste Resume Text
        </button>
      </div>

      {mode === "pdf" ? (
        <ResumeUpload
          selectedFile={selectedFile}
          onSelectFile={(file) => {
            setSelectedFile(file);
            setPdfError("");
          }}
          onClearFile={() => {
            setSelectedFile(null);
            setPdfError("");
          }}
          onParse={handleParsePdf}
          isPending={pdfMutation.isPending}
          errorMessage={pdfError}
        />
      ) : (
        <ResumeTextInput
          value={rawTextInput}
          onChange={(nextValue) => {
            setRawTextInput(nextValue);
            setTextError("");
          }}
          onClear={() => {
            setRawTextInput("");
            setTextError("");
          }}
          onParse={handleParseText}
          isPending={textMutation.isPending}
          serverError={textError}
        />
      )}

      {parseOutput && (
        <div className="space-y-6">
          <ParsedResumeView
            parsed={parseOutput.parsed}
            onReset={handleResetResult}
          />
          <ExtractedResumeText
            extractedText={parseOutput.extractedText}
            onUseInAts={handleUseInAts}
          />
        </div>
      )}
    </div>
  );
}
