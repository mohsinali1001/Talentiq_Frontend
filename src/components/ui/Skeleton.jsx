import Loader from "./Loader";

export function Skeleton({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-slate-200/70 ${className}`}
    />
  );
}

/**
 * Section-level initial loading state. The skeleton keeps the final layout
 * stable (no content jump when data arrives) and the TalentIQ loader sits on
 * top as the branded "something is loading" signal. When several cards are
 * stacked next to each other only the first one shows the loader (see
 * .skel-card in index.css) so a page never shows two animations at once.
 */
export function FormCardSkeleton({ rows = 4 }) {
  return (
    <div
      aria-busy="true"
      className="skel-card relative overflow-hidden rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <div aria-hidden="true" className="opacity-60">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="mt-2 h-4 w-72 max-w-full" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {Array.from({ length: rows }).map((_, index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <Skeleton className="h-10 w-32" />
        </div>
      </div>

      <div className="skel-card__loader absolute inset-0 flex items-center justify-center bg-white/60">
        <Loader size="md" label="Loading content" />
      </div>
    </div>
  );
}
