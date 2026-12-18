import { Info } from "lucide-react";
import { PLACEMENT_DISCLAIMER_TEXT } from "../schemas/placement.schema";

export default function PlacementDisclaimer() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3.5 text-sm text-blue-900">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
      <p>{PLACEMENT_DISCLAIMER_TEXT}</p>
    </div>
  );
}
