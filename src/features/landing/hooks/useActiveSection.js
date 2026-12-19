import { useEffect, useState } from "react";

/**
 * Tracks which landing-page section currently sits in the reading band near
 * the top of the viewport, so the navbar can highlight the matching link.
 */
export default function useActiveSection(sectionIds, initialId) {
  const [activeId, setActiveId] = useState(initialId ?? sectionIds[0] ?? "");
  const idsKey = sectionIds.join("|");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const ids = idsKey.split("|").filter(Boolean);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (elements.length === 0) return undefined;

    const intersecting = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id);
          } else {
            intersecting.delete(entry.target.id);
          }
        }

        const current = ids.filter((id) => intersecting.has(id)).pop();
        if (current) setActiveId(current);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [idsKey]);

  return activeId;
}
