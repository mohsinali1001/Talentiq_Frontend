import { Link } from "react-router-dom";
import { CheckCircle2, ChevronRight, Circle } from "lucide-react";
import StatusBadge from "../../../components/shared/StatusBadge";
import Card from "../../../components/ui/Card";
import { Skeleton } from "../../../components/ui/Skeleton";

export default function ProfileCompletionCard({
  profile,
  studentProfile,
  skills,
  verification,
  isLoading,
}) {
  const hasPersonalProfile = Boolean(profile?.full_name?.trim());
  const hasAcademicProfile = Boolean(studentProfile);
  const skillCount = Array.isArray(skills) ? skills.length : 0;
  const hasSkills = skillCount > 0;
  const verificationStatus = verification?.status || null;
  const isVerified = verificationStatus === "approved";

  const items = [
    {
      label: "Personal profile",
      done: hasPersonalProfile,
      detail: hasPersonalProfile ? profile.full_name : "Name not set",
      to: "/app/profile",
    },
    {
      label: "Academic profile",
      done: hasAcademicProfile,
      detail: hasAcademicProfile
        ? `CGPA ${studentProfile.cgpa} (0–10 scale)`
        : "Not completed yet",
      to: "/app/profile/academic",
    },
    {
      label: "Skills profile",
      done: hasSkills,
      detail: hasSkills
        ? `${skillCount} skill${skillCount === 1 ? "" : "s"} selected`
        : "No skills selected yet",
      to: "/app/skills",
    },
    {
      label: "University verification",
      done: isVerified,
      detail: verificationStatus
        ? null
        : "No verification request submitted",
      status: verificationStatus,
      to: "/app/verification",
    },
  ];

  const completedCount = items.filter((item) => item.done).length;

  return (
    <Card className="h-fit p-6">
      <div className="flex items-start justify-between gap-3 border-b border-slate-200/90 pb-4">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-slate-900">
            Profile setup progress
          </h2>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Checklist from your saved records (separate from the official
            readiness index).
          </p>
        </div>
        {!isLoading && (
          <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-slate-700">
            {completedCount}/{items.length}
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="mt-4 space-y-2.5">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : (
        <ul className="mt-4 space-y-2">
          {items.map((item) => (
            <li key={item.label}>
              <Link
                to={item.to}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/50 px-3.5 py-2.5 transition hover:border-blue-300 hover:bg-white"
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  {item.done ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 group-hover:text-slate-400"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900">
                      {item.label}
                    </p>
                    {item.detail && (
                      <p className="truncate text-xs text-slate-500">
                        {item.detail}
                      </p>
                    )}
                  </div>
                </div>

                {item.status ? (
                  <StatusBadge status={item.status} />
                ) : (
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-600"
                    aria-hidden="true"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
