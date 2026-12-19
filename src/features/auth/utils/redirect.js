/**
 * Resolve a safe internal post-login redirect path from router location state.
 * Prevents open-redirect paths (must start with single "/" and not "//").
 * @param {unknown} locationState
 * @returns {string}
 */
export function getSafePostLoginPath(locationState) {
  const from =
    locationState && typeof locationState === "object"
      ? locationState.from
      : null;

  if (typeof from === "string") {
    if (from.startsWith("/") && !from.startsWith("//")) {
      return from;
    }
    return "/dashboard";
  }

  if (from && typeof from === "object" && typeof from.pathname === "string") {
    const pathname = from.pathname;
    if (!pathname.startsWith("/") || pathname.startsWith("//")) {
      return "/dashboard";
    }
    const search = typeof from.search === "string" ? from.search : "";
    const hash = typeof from.hash === "string" ? from.hash : "";
    const fullPath = `${pathname}${search}${hash}`;
    if (
      fullPath.startsWith("/login") ||
      fullPath.startsWith("/register") ||
      fullPath.startsWith("/forgot-password")
    ) {
      return "/dashboard";
    }
    return fullPath;
  }

  return "/dashboard";
}
