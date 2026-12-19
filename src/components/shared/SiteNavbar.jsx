import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { useAuth } from "../../app/providers/AuthProvider";
import BrandLogo from "../brand/BrandLogo";

const LINK_BASE =
  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200";
const LINK_ACTIVE = "bg-indigo-600/10 text-indigo-700";
const LINK_IDLE = "text-ink-soft hover:bg-slate-900/5 hover:text-ink";

/**
 * Floating glass navigation used on the landing page and public pages.
 *
 * items: [{ label, href }]  in-page anchors (landing page)
 *        [{ label, to, end }] router links (public pages)
 * activeHref: which anchor is highlighted (anchor items only)
 */
export default function SiteNavbar({ items, activeHref = "" }) {
  const { isAuthenticated } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const glass =
    "border backdrop-blur-xl backdrop-saturate-150 transition-all duration-300";
  const glassState = scrolled
    ? "border-white/70 bg-white/80 shadow-[0_12px_40px_-14px_rgba(23,21,74,0.32)]"
    : "border-white/60 bg-white/65 shadow-[0_6px_24px_-12px_rgba(23,21,74,0.2)]";

  function renderDesktopItem(item) {
    if (item.to) {
      return (
        <NavLink
          key={item.label}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `${LINK_BASE} ${isActive ? LINK_ACTIVE : LINK_IDLE}`
          }
        >
          {item.label}
        </NavLink>
      );
    }
    const isActive = item.href === activeHref;
    return (
      <a
        key={item.label}
        href={item.href}
        aria-current={isActive ? "location" : undefined}
        className={`${LINK_BASE} ${isActive ? LINK_ACTIVE : LINK_IDLE}`}
      >
        {item.label}
      </a>
    );
  }

  function renderMobileItem(item) {
    const closeMenu = () => setMenuOpen(false);
    const base = "block rounded-2xl px-4 py-3 text-sm font-medium transition-colors";
    if (item.to) {
      return (
        <NavLink
          key={item.label}
          to={item.to}
          end={item.end}
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? LINK_ACTIVE : "text-ink hover:bg-slate-900/5"}`
          }
        >
          {item.label}
        </NavLink>
      );
    }
    const isActive = item.href === activeHref;
    return (
      <a
        key={item.label}
        href={item.href}
        onClick={closeMenu}
        className={`${base} ${isActive ? LINK_ACTIVE : "text-ink hover:bg-slate-900/5"}`}
      >
        {item.label}
      </a>
    );
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="pointer-events-auto mx-auto max-w-5xl">
        <div
          className={`flex items-center justify-between gap-3 rounded-full py-2 pl-4 pr-2.5 sm:pl-5 ${glass} ${glassState}`}
        >
          <Link to="/" aria-label="TalentIQ home" className="shrink-0">
            <BrandLogo size="md" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {items.map(renderDesktopItem)}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(79,70,229,0.7)] transition hover:bg-indigo-700"
              >
                Open Dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-slate-900/5"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(79,70,229,0.7)] transition hover:bg-indigo-700"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-slate-900/5 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {menuOpen && (
          <div
            id="site-mobile-menu"
            className={`animate-ui-scale-in mt-2 rounded-3xl p-3 md:hidden ${glass} border-white/70 bg-white/95 shadow-[0_18px_48px_-16px_rgba(23,21,74,0.35)]`}
          >
            <nav aria-label="Mobile navigation" className="space-y-1">
              {items.map(renderMobileItem)}
            </nav>

            <div className="mt-3 flex flex-col gap-2 border-t border-slate-900/10 pt-3">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full bg-indigo-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  Open Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full border border-slate-900/10 bg-white px-5 py-3 text-center text-sm font-semibold text-ink transition hover:bg-slate-50"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full bg-indigo-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
