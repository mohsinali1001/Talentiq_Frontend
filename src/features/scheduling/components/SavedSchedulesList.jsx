import { Calendar } from "lucide-react";
import Card from "../../../components/ui/Card";
import { formatDateTime } from "../../../lib/utils/formatters";

export default function SavedSchedulesList({ schedules = [] }) {
  return (
    <div className="space-y-4">
      {schedules.map((schedule) => {
        const assignments = Array.isArray(schedule.assignments)
          ? schedule.assignments
          : [];

        return (
          <Card key={schedule.id} className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {schedule.title}
                </h3>
                <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500">
                  {schedule.created_at && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      Saved {formatDateTime(schedule.created_at)}
                    </span>
                  )}
                  {schedule.job_id && (
                    <span className="font-mono">Job ID: {schedule.job_id}</span>
                  )}
                </div>
              </div>

              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {assignments.length}{" "}
                {assignments.length === 1 ? "assignment" : "assignments"}
              </span>
            </div>

            {assignments.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-3 py-2">Slot</th>
                      <th className="px-3 py-2">Round</th>
                      <th className="px-3 py-2">Candidate</th>
                      <th className="px-3 py-2">Interviewer</th>
                      <th className="px-3 py-2">Room</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {assignments.map((item, idx) => (
                      <tr key={`${schedule.id}-row-${idx}`}>
                        <td className="px-3 py-2 font-medium text-slate-900">
                          {item.slot || "—"}
                        </td>
                        <td className="px-3 py-2 capitalize text-slate-700">
                          {item.round || "—"}
                        </td>
                        <td className="px-3 py-2 text-slate-900">
                          {item.candidate_name || item.candidate_id || "—"}
                        </td>
                        <td className="px-3 py-2 text-slate-700">
                          {item.interviewer_name || item.interviewer_id || "—"}
                        </td>
                        <td className="px-3 py-2 text-slate-700">
                          {item.room_name || item.room_id || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
