import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets window scroll to the top on route pathname changes (including browser
 * back/forward navigation), without interfering with internal scroll containers
 * like the sidebar, tables, or modal dialogs. In-page hash links scroll smoothly
 * unless the visitor prefers reduced motion.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (hash) {
      const targetId = hash.slice(1);
      const element = targetId ? document.getElementById(targetId) : null;
      if (element) {
        element.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}
