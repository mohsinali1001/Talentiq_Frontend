import { useEffect, useState } from "react";
import { useAuth } from "../providers/AuthProvider";
import { FullScreenLoader } from "../../components/ui/Loader";

const SPLASH_ID = "boot-splash";
const SPLASH_REMOVE_FALLBACK_MS = 600;

/**
 * Holds the app back until startup is genuinely finished.
 *
 * AuthProvider only sets `isLoading` to false after Supabase has restored (or
 * ruled out) a session AND, when a session exists, the /auth/me profile request
 * has settled. Until then no route, guard or page is mounted, so nothing can
 * flash an unstyled, signed-out or half-initialised screen.
 *
 * While waiting, the static splash from index.html stays on screen. It is the
 * same animated SVG, so the hand-over from "HTML is loading" to "React is
 * loading" never restarts the animation. There is no timer deciding when the
 * loader hides: it is removed only when `isLoading` turns false.
 */
export default function BootGate({ children }) {
  const { isLoading } = useAuth();
  const [hasSplash] = useState(() =>
    Boolean(document.getElementById(SPLASH_ID)),
  );

  useEffect(() => {
    if (isLoading) return undefined;

    const splash = document.getElementById(SPLASH_ID);
    if (!splash) return undefined;

    let removed = false;
    function removeSplash() {
      if (removed) return;
      removed = true;
      splash.remove();
    }

    splash.classList.add("boot-splash--hide");
    splash.addEventListener("transitionend", removeSplash, { once: true });
    const fallback = window.setTimeout(removeSplash, SPLASH_REMOVE_FALLBACK_MS);

    return () => {
      window.clearTimeout(fallback);
      splash.removeEventListener("transitionend", removeSplash);
    };
  }, [isLoading]);

  if (isLoading) {
    return hasSplash ? null : <FullScreenLoader label="Loading TalentIQ" />;
  }

  return children;
}
