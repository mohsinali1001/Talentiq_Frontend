import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Info,
} from "lucide-react";
import { useAuth } from "../../app/providers/AuthProvider";
import BrandLogo from "../../components/brand/BrandLogo";
import SiteNavbar from "../../components/shared/SiteNavbar";
import ProductPreview from "./components/ProductPreview";
import Reveal from "./components/Reveal";
import RoleExplorer from "./components/RoleExplorer";
import {
  CORE_HIGHLIGHTS,
  FEATURE_CATALOGUE,
  NAV_ITEMS,
  SECTION_IDS,
  WORKFLOW_STEPS,
} from "./content";
import useActiveSection from "./hooks/useActiveSection";

const COPYRIGHT_YEAR = new Date().getFullYear();

const PRIMARY_CTA =
  "inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(79,70,229,0.75)] transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-700";
const SECONDARY_CTA =
  "inline-flex items-center justify-center gap-2 rounded-full border border-slate-900/10 bg-white/70 px-6 py-3.5 text-sm font-semibold text-ink backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white";

function SectionHeading({ eyebrow, title, description, tone = "indigo" }) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.14em] ${tone === "cyan" ? "text-cyan-700" : "text-indigo-600"
          }`}
      >
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl sm:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-ink-soft">{description}</p>
      )}
    </div>
  );
}

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const activeSectionId = useActiveSection(SECTION_IDS, "home");

  const primaryCtaTarget = isAuthenticated ? "/dashboard" : "/register";
  const primaryCtaLabel = isAuthenticated ? "Open Dashboard" : "Get Started";

  return (
    <div className="min-h-screen bg-mist text-ink">
      <SiteNavbar items={NAV_ITEMS} activeHref={`#${activeSectionId}`} />

      <main>
        {/* Hero */}
        <section
          id="home"
          className="relative scroll-mt-24 overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -top-32 left-1/2 h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-indigo-400/20 blur-3xl" />
            <div className="absolute -right-24 top-40 h-80 w-80 rounded-full bg-cyan-300/25 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="lg:col-span-6">
              <div
                className="hero-rise inline-flex items-center gap-2 rounded-full border border-indigo-200/70 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 backdrop-blur"
                style={{ "--rise-delay": "0ms" }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-cyan-500"
                  aria-hidden="true"
                />
                Career &amp; placement intelligence
              </div>

              <h1
                className="hero-rise mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.1] lg:text-[3rem]"
                style={{ "--rise-delay": "90ms" }}
              >
                Turn career readiness into a clear,{" "}
                <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  <span className="whitespace-nowrap">evidence-based</span>{" "}
                  plan.
                </span>
              </h1>

              <p
                className="hero-rise mt-6 max-w-xl text-base leading-7 text-ink-soft sm:text-lg sm:leading-8"
                style={{ "--rise-delay": "180ms" }}
              >
                TalentIQ brings verified academic records, skill-graph career
                paths, ML placement estimates, and AI resume tools together for
                students, recruiters, and placement offices.
              </p>

              <div
                className="hero-rise mt-9 flex flex-wrap items-center gap-3"
                style={{ "--rise-delay": "270ms" }}
              >
                <Link to={primaryCtaTarget} className={PRIMARY_CTA}>
                  {primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href="#features" className={SECONDARY_CTA}>
                  Explore Features
                </a>
              </div>

              <div
                className="hero-rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-900/10 pt-6 text-xs font-medium text-ink-soft"
                style={{ "--rise-delay": "360ms" }}
              >
                <Link
                  to="/assessments/topics"
                  className="inline-flex items-center gap-1.5 transition hover:text-indigo-700"
                >
                  <BookOpen
                    className="h-3.5 w-3.5 text-cyan-600"
                    aria-hidden="true"
                  />
                  Public Skill Assessments
                </Link>
                <Link
                  to="/jobs"
                  className="inline-flex items-center gap-1.5 transition hover:text-indigo-700"
                >
                  <Briefcase
                    className="h-3.5 w-3.5 text-indigo-600"
                    aria-hidden="true"
                  />
                  Browse Job Board
                </Link>
                <Link
                  to="/companies"
                  className="inline-flex items-center gap-1.5 transition hover:text-indigo-700"
                >
                  <Building2
                    className="h-3.5 w-3.5 text-slate-500"
                    aria-hidden="true"
                  />
                  Company Directory
                </Link>
              </div>
            </div>

            <div
              className="hero-rise lg:col-span-6"
              style={{ "--rise-delay": "300ms" }}
            >
              <ProductPreview />
            </div>
          </div>
        </section>

        {/* Platform overview */}
        <section
          id="about"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
        >
          <Reveal>
            <SectionHeading
              eyebrow="Platform Overview"
              title="Structured career intelligence from profile setup to placement"
              description="Instead of scattered spreadsheets and disconnected prep tools, TalentIQ keeps academic verification, readiness diagnostics, skill credentials, and hiring workflows grounded in one system of record."
              tone="cyan"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CORE_HIGHLIGHTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 90}
                  className="group flex flex-col rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_1px_2px_rgba(23,21,74,0.04)] transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_24px_48px_-24px_rgba(79,70,229,0.35)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-ink-soft">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">
                    {item.description}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-8 flex items-start gap-3 rounded-2xl border border-cyan-200/70 bg-cyan-50/60 px-5 py-4 text-sm leading-6 text-ink-soft">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700"
              aria-hidden="true"
            />
            <p>
              Placement results are statistical estimates produced by a trained
              model, not guarantees of employment. Attrition prediction is an
              educational demonstration and is not intended for employment
              decisions.
            </p>
          </Reveal>
        </section>

        {/* Features */}
        <section
          id="features"
          className="scroll-mt-24 border-y border-slate-200/80 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Core Capabilities"
                title="Every module built for measurable preparation"
              />
              <Link
                to="/assessments/topics"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
              >
                Try a public skill assessment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURE_CATALOGUE.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Reveal
                    key={feature.title}
                    delay={(index % 3) * 80}
                    className="group flex flex-col rounded-3xl border border-slate-200/90 bg-mist/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:bg-white hover:shadow-[0_20px_40px_-22px_rgba(79,70,229,0.35)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-indigo-600 transition group-hover:border-indigo-200">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-semibold text-cyan-700">
                        {feature.category}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                      {feature.description}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
        >
          <Reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="From academic record to verified readiness in four steps"
              tone="cyan"
            />
          </Reveal>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-[1.35rem] hidden h-px bg-linear-to-r from-indigo-200 via-cyan-200 to-indigo-200 lg:block"
            />
            <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item, index) => (
                <Reveal
                  as="li"
                  key={item.step}
                  delay={index * 100}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(23,21,74,0.04)]"
                >
                  <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ink font-mono text-xs font-semibold text-white ring-4 ring-mist">
                    {item.step}
                  </span>
                  <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Role-based use cases */}
        <section
          id="roles"
          className="scroll-mt-24 border-t border-slate-200/80 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Role-Based Workspaces"
                title="Tailored views for students and institutions"
                description="Select a role to see the modules available in its workspace."
              />
            </Reveal>
            <Reveal delay={80}>
              <RoleExplorer />
            </Reveal>
          </div>
        </section>

        {/* Final CTA */}
        <section
          id="get-started"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
        >
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-white shadow-[0_30px_80px_-30px_rgba(23,21,74,0.6)] sm:px-14 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-indigo-500/40 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 left-1/4 h-64 w-64 rounded-full bg-cyan-400/25 blur-3xl"
            />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-300">
                  Ready to start
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl sm:leading-[1.15]">
                  Bring clarity to your career readiness and hiring pipeline.
                </h2>
                <p className="mt-4 text-sm leading-6 text-indigo-100/80 sm:text-base sm:leading-7">
                  Create an account to access your personalized workspace, or
                  explore public job postings and skill assessments right away.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={primaryCtaTarget}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-50"
                >
                  {primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/jobs"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white/15"
                >
                  Browse Jobs
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/90 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-sm">
              <BrandLogo size="md" />
              <p className="mt-4 text-sm leading-6 text-ink-soft">
                AI-powered career readiness, skill verification, placement
                analytics, and campus recruitment platform.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Platform
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                  <li>
                    <a href="#features" className="transition hover:text-indigo-700">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#how-it-works" className="transition hover:text-indigo-700">
                      How It Works
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="transition hover:text-indigo-700">
                      Overview
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Explore
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                  <li>
                    <Link to="/jobs" className="transition hover:text-indigo-700">
                      Browse Jobs
                    </Link>
                  </li>
                  <li>
                    <Link to="/companies" className="transition hover:text-indigo-700">
                      Companies
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/assessments/topics"
                      className="transition hover:text-indigo-700"
                    >
                      Skill Assessments
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Account
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                  <li>
                    <Link to="/login" className="transition hover:text-indigo-700">
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" className="transition hover:text-indigo-700">
                      Get Started
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/forgot-password"
                      className="transition hover:text-indigo-700"
                    >
                      Forgot Password
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>© {COPYRIGHT_YEAR} TalentIQ. All rights reserved.</span>
            <span>Built for verified student readiness and hiring clarity.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
