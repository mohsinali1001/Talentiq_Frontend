import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useToast } from "../../../app/providers/toastContext";
import Button from "../../../components/ui/Button";
import { LoadingOverlay } from "../../../components/ui/Loader";
import { requestPasswordReset } from "../api/auth.api";

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15";

export default function ForgotPasswordPage() {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError("Please enter your account email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await requestPasswordReset({
        email: cleanEmail,
      });

      const resolvedMessage =
        result.message ||
        "If an account with that email exists, a password reset link has been sent.";
      setMessage(resolvedMessage);
      toast.info("Reset request submitted", resolvedMessage);
    } catch (requestError) {
      const resolvedError =
        requestError.normalized?.message ||
        "Unable to process your request. Please try again.";
      setError(resolvedError);
      toast.error("Reset request failed", resolvedError);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <Link
        to="/login"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to sign in
      </Link>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          Password Recovery
        </p>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
          Reset your password
        </h1>
        <p className="mt-1.5 text-sm leading-6 text-slate-500">
          Enter your account email address. If an account exists, you will
          receive a password reset link.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {message && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3.5 py-3 text-sm text-emerald-800"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}

      <LoadingOverlay active={isSubmitting} label="Sending reset link" className="mt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="forgot-email"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Email address
            </label>
            <input
              id="forgot-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              required
              autoComplete="email"
              placeholder="you@example.com"
              className={INPUT_CLASS}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            variant="brand"
            isLoading={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? "Sending..." : "Send reset link"}
          </Button>
        </form>
      </LoadingOverlay>
    </div>
  );
}
