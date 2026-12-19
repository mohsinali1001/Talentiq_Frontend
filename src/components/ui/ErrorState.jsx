import { AlertTriangle, Lock, RefreshCw, SearchX } from "lucide-react";
import Button from "./Button";
import Card from "./Card";

export default function ErrorState({
  error,
  title,
  message,
  onRetry,
  action,
}) {
  const status = error?.normalized?.status ?? error?.status ?? null;
  const isForbidden = status === 403;
  const isNotFound = status === 404;

  const Icon = isForbidden ? Lock : isNotFound ? SearchX : AlertTriangle;

  const resolvedTitle =
    title ||
    (isForbidden
      ? "Access denied"
      : isNotFound
        ? "Resource not found"
        : "Something went wrong");

  const resolvedMessage =
    message ||
    error?.normalized?.message ||
    error?.message ||
    "We could not complete your request. Please try again.";

  return (
    <Card
      className={`p-8 text-center ${
        isForbidden ? "border-amber-200/90" : "border-red-200/80"
      }`}
    >
      <div
        className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border ${
          isForbidden
            ? "border-amber-200 bg-amber-50 text-amber-600"
            : "border-red-200 bg-red-50 text-red-600"
        }`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 className="text-base font-semibold tracking-tight text-slate-900">
        {resolvedTitle}
      </h2>
      <p className="mx-auto mt-1.5 max-w-md text-sm leading-6 text-slate-600">
        {resolvedMessage}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {onRetry && !isForbidden && (
          <Button variant="secondary" onClick={onRetry}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </Button>
        )}
        {action}
      </div>
    </Card>
  );
}
