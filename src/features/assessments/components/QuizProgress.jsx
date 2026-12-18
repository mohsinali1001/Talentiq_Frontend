export default function QuizProgress({
  questions,
  currentIndex,
  answers,
  onSelectIndex,
  disabled = false,
}) {
  const total = questions.length;
  const answeredCount = questions.filter(
    (q) => answers[String(q.id)] !== undefined,
  ).length;
  const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-slate-900">
          Question {currentIndex + 1} of {total}
        </span>
        <span className="text-xs font-medium text-slate-500">
          {answeredCount} of {total} answered
        </span>
      </div>

      <div
        className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = answers[String(q.id)] !== undefined;
          return (
            <button
              key={q.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelectIndex(idx)}
              aria-label={`Go to question ${idx + 1}`}
              aria-current={isCurrent ? "step" : undefined}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold transition ${
                isCurrent
                  ? "border-blue-600 bg-blue-600 text-white"
                  : isAnswered
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
