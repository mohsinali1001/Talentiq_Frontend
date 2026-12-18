import { AlertTriangle } from "lucide-react";
import { ATTRITION_DISCLAIMER_TEXT } from "../schemas/attrition.schema";

export default function AttritionDisclaimer() {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-sm text-amber-950"
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
      <div>
        <p className="font-semibold">Demonstration Model Notice</p>
        <p className="mt-0.5">{ATTRITION_DISCLAIMER_TEXT}</p>
      </div>
    </div>
  );
}
