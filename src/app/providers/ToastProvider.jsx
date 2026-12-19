import { useCallback, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { ToastContext } from "./toastContext";

const VARIANT_STYLES = {
  success: {
    container: "border-emerald-200/90 bg-white text-slate-900 ring-1 ring-emerald-500/15",
    iconWrap: "bg-emerald-50 text-emerald-600",
    icon: CheckCircle2,
  },
  error: {
    container: "border-red-200/90 bg-white text-slate-900 ring-1 ring-red-500/15",
    iconWrap: "bg-red-50 text-red-600",
    icon: AlertCircle,
  },
  info: {
    container: "border-blue-200/90 bg-white text-slate-900 ring-1 ring-blue-500/15",
    iconWrap: "bg-blue-50 text-blue-600",
    icon: Info,
  },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, description, variant = "info", duration = 4500 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      setToasts((current) => [...current, { id, title, description, variant }]);

      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }

      return id;
    },
    [dismissToast],
  );

  const value = useMemo(
    () => ({
      showToast,
      dismissToast,
      success: (title, description) =>
        showToast({ title, description, variant: "success" }),
      error: (title, description) =>
        showToast({ title, description, variant: "error", duration: 6000 }),
      info: (title, description) =>
        showToast({ title, description, variant: "info" }),
    }),
    [showToast, dismissToast],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      >
        {toasts.map((toast) => {
          const style = VARIANT_STYLES[toast.variant] || VARIANT_STYLES.info;
          const Icon = style.icon;
          return (
            <div
              key={toast.id}
              role="status"
              className={`animate-ui-scale-in pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-lg ${style.container}`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${style.iconWrap}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                {toast.title && (
                  <p className="text-sm font-semibold text-slate-900">
                    {toast.title}
                  </p>
                )}
                {toast.description && (
                  <p className="mt-0.5 text-xs leading-5 text-slate-600">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
