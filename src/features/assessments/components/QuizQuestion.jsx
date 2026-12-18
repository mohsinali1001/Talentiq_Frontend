import { Check } from "lucide-react";
import Card from "../../../components/ui/Card";

export default function QuizQuestion({
  question,
  selectedOptionIndex,
  onSelectOption,
  disabled = false,
}) {
  if (!question) return null;

  const options = Array.isArray(question.options) ? question.options : [];

  return (
    <Card className="p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
        Question #{question.id}
      </p>
      <h2 className="mt-2 text-lg font-semibold leading-7 text-slate-900">
        {question.question}
      </h2>

      <div
        role="radiogroup"
        aria-label={`Options for question ${question.id}`}
        className="mt-5 space-y-3"
      >
        {options.map((optionText, index) => {
          const isSelected = selectedOptionIndex === index;
          return (
            <button
              key={`${question.id}-opt-${index}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onSelectOption(question.id, index)}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition ${
                isSelected
                  ? "border-blue-600 bg-blue-50/70 font-medium text-blue-950 ring-1 ring-blue-600"
                  : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <span>{optionText}</span>
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  isSelected
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-300 bg-white"
                }`}
              >
                {isSelected && <Check className="h-3 w-3" aria-hidden="true" />}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
