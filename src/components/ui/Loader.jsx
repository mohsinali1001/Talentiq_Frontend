import preloaderUrl from "../../assets/preloading/talentiq-preloader.svg";

/**
 * Central loading visual for TalentIQ.
 *
 * Every loading surface in the app renders the same animated SVG
 * (src/assets/preloading/talentiq-preloader.svg) through this file, so the
 * artwork, sizing and accessibility behaviour are defined in exactly one place.
 *
 * - <Loader />            base visual, pick a size
 * - <FullScreenLoader />  whole-viewport state (guards, fallbacks)
 * - <SectionLoader />     a page or card area that is waiting for its data
 * - <InlineLoader />      compact loader with a text label beside it
 * - <LoadingOverlay />    wraps a card/form/dialog and dims it while a
 *                         long-running operation (upload, AI, ML) is in flight
 */

const SIZE_CLASSES = {
  sm: "w-14",
  md: "w-24",
  lg: "w-36",
  xl: "w-52",
  screen: "w-[min(18rem,62vw)]",
};

export default function Loader({
  size = "md",
  label = "Loading",
  showLabel = false,
  className = "",
}) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex flex-col items-center gap-2 ${className}`}
    >
      <img
        src={preloaderUrl}
        alt=""
        aria-hidden="true"
        draggable="false"
        decoding="async"
        className={`aspect-[700/750] h-auto select-none ${SIZE_CLASSES[size] || SIZE_CLASSES.md}`}
      />
      {showLabel ? (
        <span className="text-sm font-medium text-slate-600">{label}</span>
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </span>
  );
}

export function FullScreenLoader({ label = "Loading TalentIQ" }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7f8fd] px-6">
      <Loader size="screen" label={label} />
    </div>
  );
}

export function SectionLoader({
  label = "Loading",
  size = "md",
  showLabel = false,
  className = "min-h-[16rem]",
}) {
  return (
    <div className={`flex w-full items-center justify-center ${className}`}>
      <Loader size={size} label={label} showLabel={showLabel} />
    </div>
  );
}

export function InlineLoader({ label = "Loading", size = "sm", className = "" }) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <img
        src={preloaderUrl}
        alt=""
        aria-hidden="true"
        draggable="false"
        decoding="async"
        className={`aspect-[700/750] h-auto shrink-0 select-none ${SIZE_CLASSES[size] || SIZE_CLASSES.sm}`}
      />
      <span className="text-sm text-slate-500">{label}</span>
    </span>
  );
}

export function LoadingOverlay({
  active = false,
  label = "Working on it",
  size = "md",
  className = "",
  children,
}) {
  return (
    <div className={`relative ${className}`} aria-busy={active || undefined}>
      {children}
      {active && (
        <div className="loader-overlay absolute inset-0 z-10 rounded-xl bg-white/75 backdrop-blur-[1.5px]">
          <div className="sticky top-[28vh] flex justify-center px-4 pt-10 sm:pt-14">
            <Loader size={size} label={label} showLabel />
          </div>
        </div>
      )}
    </div>
  );
}
