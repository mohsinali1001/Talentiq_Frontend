import { useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import { LoadingOverlay } from "../../../components/ui/Loader";
import { validatePdfFile } from "../schemas/resume.schema";

function formatFileSize(bytes) {
  if (typeof bytes !== "number") return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ResumeUpload({
  selectedFile,
  onSelectFile,
  onClearFile,
  onParse,
  isPending,
  errorMessage,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState("");

  function handleFilePicked(file) {
    const validationMsg = validatePdfFile(file);
    if (validationMsg) {
      setFileError(validationMsg);
      return;
    }
    setFileError("");
    onSelectFile(file);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    if (isPending) return;
    const dropped = event.dataTransfer?.files?.[0];
    if (dropped) {
      handleFilePicked(dropped);
    }
  }

  return (
    <LoadingOverlay active={isPending} label="Parsing your PDF resume">
      <Card className="p-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-base font-semibold text-slate-900">
            Upload PDF resume
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Upload a PDF resume (maximum 10 MB) to extract raw text and
            structured sections.
          </p>
        </div>

        {(fileError || errorMessage) && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {fileError || errorMessage}
          </div>
        )}

        <div
          onDragOver={(event) => {
            event.preventDefault();
            if (!isPending) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`mt-5 rounded-xl border-2 border-dashed p-6 text-center transition ${isDragging
              ? "border-blue-500 bg-blue-50/50"
              : "border-slate-200 bg-slate-50/60"
            }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            disabled={isPending}
            onChange={(event) => {
              const picked = event.target.files?.[0];
              if (picked) handleFilePicked(picked);
              event.target.value = "";
            }}
            className="sr-only"
            aria-label="Choose PDF resume file"
          />

          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-600 shadow-2xs">
            <Upload className="h-5 w-5" aria-hidden="true" />
          </div>

          <p className="text-sm font-medium text-slate-900">
            Drag and drop your PDF resume here
          </p>
          <p className="mt-1 text-xs text-slate-500">
            PDF files only · Up to 10 MB
          </p>

          <div className="mt-4">
            <Button
              type="button"
              variant="secondary"
              disabled={isPending}
              onClick={() => fileInputRef.current?.click()}
            >
              Browse files
            </Button>
          </div>
        </div>

        {selectedFile && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <FileText className="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">
                  {selectedFile.name}
                </p>
                <p className="text-xs text-slate-500">
                  {formatFileSize(selectedFile.size)}
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={isPending}
              onClick={() => {
                setFileError("");
                onClearFile();
              }}
              aria-label="Remove selected file"
              className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="mt-5 flex justify-end border-t border-slate-200 pt-4">
          <Button
            type="button"
            disabled={!selectedFile}
            isLoading={isPending}
            onClick={onParse}
          >
            {isPending ? "Parsing PDF..." : "Parse PDF resume"}
          </Button>
        </div>
      </Card>
    </LoadingOverlay>
  );
}
