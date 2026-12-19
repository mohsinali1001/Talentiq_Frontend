/**
 * TalentIQ logo lockup.
 *
 * public/brand/talentiq-logo.png is a 900x900 canvas whose artwork only fills
 * x 213-700 / y 209-673, so rendering it directly leaves most of the box empty
 * and makes the mark look tiny. This component crops the transparent padding
 * with CSS (no new image file, no distortion) so `size` controls the visible
 * mark height.
 */

const CROP = { x: 205, y: 201, width: 503, height: 480, canvas: 900 };

const MARK_HEIGHT = {
  sm: "h-8",
  md: "h-10",
  lg: "h-12",
  xl: "h-16",
};

const WORDMARK_SIZE = {
  sm: "text-base",
  md: "text-xl",
  lg: "text-2xl",
  xl: "text-3xl",
};

export default function BrandLogo({
  size = "md",
  tone = "dark",
  showWordmark = true,
  className = "",
}) {
  const imageWidth = (CROP.canvas / CROP.width) * 100;
  const offsetX = (CROP.x / CROP.width) * 100;
  const offsetY = (CROP.y / CROP.height) * 100;

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`relative block shrink-0 overflow-hidden ${MARK_HEIGHT[size] || MARK_HEIGHT.md}`}
        style={{ aspectRatio: `${CROP.width} / ${CROP.height}` }}
      >
        <img
          src="/brand/talentiq-logo.png"
          alt={showWordmark ? "" : "TalentIQ"}
          aria-hidden={showWordmark ? "true" : undefined}
          draggable="false"
          className="absolute max-w-none select-none"
          style={{
            width: `${imageWidth}%`,
            left: `-${offsetX}%`,
            top: `-${offsetY}%`,
          }}
        />
      </span>
      {showWordmark && (
        <span
          className={`font-semibold tracking-tight ${WORDMARK_SIZE[size] || WORDMARK_SIZE.md} ${
            tone === "light" ? "text-white" : "text-ink"
          }`}
        >
          TalentIQ
        </span>
      )}
    </span>
  );
}
