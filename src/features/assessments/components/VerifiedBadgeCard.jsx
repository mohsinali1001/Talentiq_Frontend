import { Award, CheckCircle2 } from "lucide-react";
import Card from "../../../components/ui/Card";
import { formatTopicTitle } from "../schemas/assessment.schema";

export default function VerifiedBadgeCard({ topic }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          <Award className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          Verified
        </span>
      </div>

      <h3 className="mt-4 text-base font-semibold text-slate-900">
        {formatTopicTitle(topic)}
      </h3>
      <p className="mt-0.5 font-mono text-xs text-slate-500">{topic}</p>
    </Card>
  );
}
