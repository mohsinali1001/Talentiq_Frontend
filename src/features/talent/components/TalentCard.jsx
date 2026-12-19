import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import Card from "../../../components/ui/Card";
import { formatTalentBadgeLabel } from "../schemas/talent.schema";

export default function TalentCard({ student }) {
  if (!student) return null;

  const badges = Array.isArray(student.verified_badges)
    ? student.verified_badges
    : [];
  const hasCgpa =
    student.cgpa !== null &&
    student.cgpa !== undefined &&
    !Number.isNaN(Number(student.cgpa));

  return (
    <Card className="flex h-full flex-col justify-between p-5">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {student.full_name || "Verified Student"}
            </h2>
            {student.university_name && (
              <p className="mt-0.5 text-sm font-medium text-slate-600">
                {student.university_name}
              </p>
            )}
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Verified
          </span>
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-slate-600">
          {student.degree && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5">
              <GraduationCap className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {student.degree}
            </span>
          )}
          {student.batch_year && (
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5">
              Batch {student.batch_year}
            </span>
          )}
          {hasCgpa && (
            <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-medium text-blue-800">
              CGPA: {Number(student.cgpa).toFixed(2)} / 10
            </span>
          )}
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Verified Assessment Badges
          </p>
          {badges.length === 0 ? (
            <p className="mt-1.5 text-xs text-slate-400">
              No passed assessment badges recorded yet.
            </p>
          ) : (
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                >
                  <Award className="h-3 w-3 text-blue-600" aria-hidden="true" />
                  {formatTalentBadgeLabel(badge)}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {student.student_id && (
        <p className="mt-4 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-400">
          Student ID: {student.student_id}
        </p>
      )}
    </Card>
  );
}
