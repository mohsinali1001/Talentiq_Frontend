
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { profile, role, logout } = useAuth();

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <main className="min-h-screen bg-[#f7f8fa]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/brand/talentiq-logo.png"
              alt="TalentIQ"
              className="h-20 w-auto object-contain"
            />
            <span className="text-lg font-semibold text-slate-900">
              TalentIQ
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Sign out
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <p className="text-sm font-medium text-blue-600">
          {role || "Account"}
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          Welcome, {profile?.full_name || "User"}
        </h1>

        <p className="mt-3 text-slate-500">
          Your TalentIQ workspace will appear here.
        </p>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">
            Authentication is connected
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Your account session and backend profile have been loaded.
            Dashboard features will be added in the upcoming implementation
            phases.
          </p>
        </div>
      </section>
    </main>
  );
}
