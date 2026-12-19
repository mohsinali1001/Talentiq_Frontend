import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Compass,
  GraduationCap,
  SlidersHorizontal,
  User,
} from "lucide-react";
import Card from "../../../components/ui/Card";

export default function NextActionsSection({
  profile,
  studentProfile,
  skills,
  verification,
  readiness,
}) {
  const actions = [];

  if (!profile?.full_name?.trim()) {
    actions.push({
      to: "/app/profile",
      title: "Complete personal profile",
      description:
        "Add your full name and review your history and officer-sharing consent settings.",
      icon: User,
      cta: "Update profile",
    });
  }

  if (!studentProfile) {
    actions.push({
      to: "/app/profile/academic",
      title: "Complete academic profile",
      description:
        "Add your CGPA (0–10), marks, internships, projects, and readiness metrics.",
      icon: GraduationCap,
      cta: "Add academic record",
    });
  }

  const skillCount = Array.isArray(skills) ? skills.length : 0;
  if (skillCount === 0) {
    actions.push({
      to: "/app/skills",
      title: "Add professional skills",
      description:
        "Select your current skills and proficiency levels so career path search can map your skill gap.",
      icon: Award,
      cta: "Select skills",
    });
  } else if (skillCount < 5) {
    actions.push({
      to: "/app/skills",
      title: "Expand your skill profile",
      description: `You currently have ${skillCount} skill${skillCount === 1 ? "" : "s"} recorded. Adding more improves career path coverage.`,
      icon: Award,
      cta: "Manage skills",
    });
  }

  if (!verification) {
    actions.push({
      to: "/app/verification",
      title: "Submit university verification",
      description:
        "Submit your university enrollment details for placement officer approval.",
      icon: BadgeCheck,
      cta: "Submit request",
    });
  } else if (verification.status === "rejected") {
    actions.push({
      to: "/app/verification",
      title: "Resubmit university verification",
      description:
        "Your previous verification request was rejected. Review remarks and submit updated details.",
      icon: BadgeCheck,
      cta: "Review & resubmit",
    });
  }

  actions.push({
    to: "/app/student/career-path",
    title: "Explore target career paths",
    description:
      "Select a career role and compute prerequisite learning paths using backend graph search.",
    icon: Compass,
    cta: "Open career path",
  });

  actions.push({
    to: "/app/analytics/what-if",
    title: "Run placement what-if simulation",
    description:
      "Test hypothetical changes to CGPA, projects, or internships without modifying saved data.",
    icon: SlidersHorizontal,
    cta: "Open what-if tool",
  });

  const backendSteps = Array.isArray(readiness?.next_steps)
    ? readiness.next_steps
    : [];

  return (
    <Card className="p-6">
      <div className="border-b border-slate-200/90 pb-4">
        <h2 className="text-base font-semibold tracking-tight text-slate-900">
          Recommended next actions
        </h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Actionable steps derived from your current backend profile and
          readiness state.
        </p>
      </div>

      {backendSteps.length > 0 && (
        <div className="mt-4 rounded-xl border border-blue-200/80 bg-blue-50/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-800">
            Analytics guidance
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-800">
            {backendSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.to + action.title}
              to={action.to}
              className="group block"
            >
              <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 transition duration-150 group-hover:border-blue-300 group-hover:shadow-sm">
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50/80 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-slate-900">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {action.description}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                  <span>{action.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </Card>
  );
}
