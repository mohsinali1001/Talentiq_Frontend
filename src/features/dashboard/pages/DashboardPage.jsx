import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  ClipboardCheck,
  GraduationCap,
  User,
} from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import Card from "../../../components/ui/Card";
import { formatRoleLabel } from "../../../lib/utils/formatters";

const QUICK_ACTIONS = [
  {
    to: "/app/profile",
    title: "Personal Profile",
    description:
      "Update your display name and manage your history and officer-sharing consent settings.",
    icon: User,
    roles: null,
  },
  {
    to: "/app/profile/academic",
    title: "Academic Profile",
    description:
      "Record your CGPA (0–10), marks, internships, projects, and career readiness metrics.",
    icon: GraduationCap,
    roles: ["student"],
  },
  {
    to: "/app/skills",
    title: "Skills Management",
    description:
      "Select skills from the TalentIQ catalogue and set your proficiency levels.",
    icon: Award,
    roles: ["student"],
  },
  {
    to: "/app/verification",
    title: "University Verification",
    description:
      "Submit your enrollment details and track academic verification status.",
    icon: BadgeCheck,
    roles: ["student", "admin"],
  },
  {
    to: "/app/verification/review",
    title: "Verification Review",
    description:
      "Review pending student verification requests and record approval decisions.",
    icon: ClipboardCheck,
    roles: ["placement_officer", "admin"],
  },
];

export default function DashboardPage() {
  const { profile, role } = useAuth();

  const availableActions = QUICK_ACTIONS.filter(
    (action) => !action.roles || (role && action.roles.includes(role)),
  );

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-blue-600">
          {formatRoleLabel(role)}
        </p>

        <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-slate-900">
          Welcome, {profile?.full_name || "User"}
        </h1>

        <p className="mt-2 text-slate-500">
          Manage your TalentIQ profile, academic credentials, skills, and
          verification workflows.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {availableActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link key={action.to} to={action.to} className="group block">
              <Card className="flex h-full flex-col justify-between p-5 transition group-hover:border-blue-300 group-hover:shadow-sm">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-base font-semibold text-slate-900">
                    {action.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-6 text-slate-500">
                    {action.description}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 group-hover:text-blue-700">
                  <span>Open</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
