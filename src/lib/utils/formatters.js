const ROLE_LABELS = {
  student: "Student",
  recruiter: "Recruiter",
  placement_officer: "Placement Officer",
  hr_demo: "HR Demo",
  admin: "Administrator",
};

export function formatRoleLabel(role) {
  if (!role) return "Account";
  return ROLE_LABELS[role] || role;
}

export function formatDateTime(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}
