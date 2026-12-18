
import { useState } from "react";
import { Link } from "react-router-dom";
import { requestPasswordReset } from "../api/auth.api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsSubmitting(true);

    try {
      const result = await requestPasswordReset({
        email: email.trim(),
      });

      setMessage(
        result.message ||
          "If an account with that email exists, a password reset link has been sent.",
      );
    } catch (requestError) {
      setError(
        requestError.normalized?.message ||
          "Unable to process your request. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <Link
        to="/login"
        className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
      >
        <span aria-hidden="true">←</span>
        Back to sign in
      </Link>

      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Reset your password
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Enter your account email address. If an account exists, you will
        receive a password reset link.
      </p>

      {error && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {message && (
        <div className="mt-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Email address
          </label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Sending..." : "Send reset link"}
        </button>
      </form>
    </div>
  );
}
