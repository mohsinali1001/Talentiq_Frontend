
import { Link, Outlet } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const COPYRIGHT_YEAR = new Date().getFullYear();

export default function AuthLayout() {
  return (
    <main className="min-h-screen bg-[#f7f8fa]">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        <section className="flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/brand/talentiq-logo.png"
              alt="TalentIQ"
              className="h-10 w-auto object-contain"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <span className="text-xl font-semibold tracking-tight text-slate-900">
              TalentIQ
            </span>
          </Link>

          <div className="mx-auto w-full max-w-md py-12">
            <Outlet />
          </div>

          <p className="text-sm text-slate-500">
            © {COPYRIGHT_YEAR} TalentIQ. All rights reserved.
          </p>
        </section>

        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#102b50] p-12 text-white lg:flex">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-32 h-[32rem] w-[32rem] rounded-full border border-white/10" />

          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <GraduationCap size={25} />
            </div>
          </div>

          <div className="relative max-w-lg">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-blue-200">
              Career intelligence platform
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight">
              Understand your potential. Build your future.
            </h1>
            <p className="mt-6 max-w-md leading-7 text-blue-100/75">
              Develop your skills, evaluate your career readiness, and make
              informed decisions about your professional journey.
            </p>
          </div>

          <div className="relative flex items-center gap-2 text-sm text-blue-100/60">
            <span className="h-2 w-2 rounded-full bg-blue-300" />
            Your career journey starts here.
          </div>
        </aside>
      </div>
    </main>
  );
}
