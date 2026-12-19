import { z } from "zod";
import { formatTopicTitle } from "../../assessments/schemas/assessment.schema.js";

export const talentSearchSchema = z
  .object({
    q: z
      .string()
      .max(100, "Search query must be 100 characters or fewer.")
      .optional()
      .default(""),
  })
  .strict();

export function extractUniqueBadges(entries = []) {
  const set = new Set();
  for (const item of entries) {
    const badges = Array.isArray(item?.verified_badges)
      ? item.verified_badges
      : [];
    for (const badge of badges) {
      if (badge) set.add(badge);
    }
  }
  return [...set].sort();
}

export function filterAndSortTalent(
  entries = [],
  { badgeFilter = "", sortBy = "cgpa_desc" } = {},
) {
  if (!Array.isArray(entries)) return [];

  const filtered = badgeFilter
    ? entries.filter(
        (item) =>
          Array.isArray(item?.verified_badges) &&
          item.verified_badges.includes(badgeFilter),
      )
    : [...entries];

  filtered.sort((a, b) => {
    if (sortBy === "batch_desc") {
      return Number(b?.batch_year || 0) - Number(a?.batch_year || 0);
    }
    if (sortBy === "name_asc") {
      return String(a?.full_name || "").localeCompare(
        String(b?.full_name || ""),
      );
    }
    const cA = typeof a?.cgpa === "number" ? a.cgpa : Number(a?.cgpa || 0);
    const cB = typeof b?.cgpa === "number" ? b.cgpa : Number(b?.cgpa || 0);
    return cB - cA;
  });

  return filtered;
}

export function formatTalentBadgeLabel(badge) {
  return formatTopicTitle(badge);
}
