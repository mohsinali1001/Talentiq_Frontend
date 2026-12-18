import { Link } from "react-router-dom";
import {
  Award,
  BadgeCheck,
  Compass,
  GraduationCap,
  LineChart,
  SlidersHorizontal,
  User,
} from "lucide-react";
import Card from "../../../components/ui/Card";

const PREP_LINKS = [
  {
    to: "/app/profile",
    label: "Personal Profile",
    note: "Name & consent settings",
    icon: User,
  },
  {
    to: "/app/profile/academic",
    label: "Academic Profile",
    note: "0–10 CGPA & marks",
    icon: GraduationCap,
  },
  {
    to: "/app/skills",
    label: "Skills",
    note: "Catalogue & proficiency",
    icon: Award,
  },
  {
    to: "/app/verification",
    label: "University Verification",
    note: "Academic verification",
    icon: BadgeCheck,
  },
  {
    to: "/app/student/career-path",
    label: "Career Path",
    note: "Roles & search algorithms",
    icon: Compass,
  },
  {
    to: "/app/analytics/what-if",
    label: "What-If Analysis",
    note: "Placement simulation",
    icon: SlidersHorizontal,
  },
];

export default function CareerPreparationOverview() {
  return (
    <Card className="p-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Career preparation modules
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Quick access to your student workspace tools.
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PREP_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 transition hover:border-blue-300 hover:bg-white"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-2xs">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900">
                  {item.label}
                </p>
                <p className="truncate text-xs text-slate-500">{item.note}</p>
              </div>
            </Link>
          );
        })}

        <div
          aria-disabled="true"
          className="flex items-center gap-3 rounded-lg border border-dashed border-slate-200 bg-slate-50/40 p-3.5 opacity-75"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-400">
            <LineChart className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-700">
              Placement Predictor
            </p>
            <p className="truncate text-xs text-slate-500">
              Scheduled for Phase 4
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
