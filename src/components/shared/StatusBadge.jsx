import { CheckCircle2, Clock, ShieldAlert, XCircle } from "lucide-react";

const STATUS_MAP = {
  pending: {
    label: "Pending Review",
    classes: "border-amber-200 bg-amber-50 text-amber-800",
    icon: Clock,
  },
  approved: {
    label: "Approved",
    classes: "border-emerald-200 bg-emerald-50 text-emerald-800",
    icon: CheckCircle2,
  },
  rejected: {
    label: "Rejected",
    classes: "border-red-200 bg-red-50 text-red-800",
    icon: XCircle,
  },
  active: {
    label: "Active",
    classes: "border-emerald-200 bg-emerald-50 text-emerald-800",
    icon: CheckCircle2,
  },
  suspended: {
    label: "Suspended",
    classes: "border-red-200 bg-red-50 text-red-800",
    icon: ShieldAlert,
  },
};

export default function StatusBadge({ status, labelOverride }) {
  const key = typeof status === "string" ? status.toLowerCase() : "";
  const config = STATUS_MAP[key] || {
    label: status || "Unknown",
    classes: "border-slate-200 bg-slate-100 text-slate-700",
    icon: null,
  };
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${config.classes}`}
    >
      {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
      {labelOverride || config.label}
    </span>
  );
}
