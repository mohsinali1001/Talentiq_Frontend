import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { USER_GROUPS } from "../content";

export default function RoleExplorer() {
  const [selectedId, setSelectedId] = useState(USER_GROUPS[0].id);
  const activeGroup =
    USER_GROUPS.find((group) => group.id === selectedId) || USER_GROUPS[0];
  const ActiveIcon = activeGroup.icon;

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-12">
      <div
        role="group"
        aria-label="Choose a role"
        className="flex flex-wrap gap-2 lg:col-span-4 lg:flex-col"
      >
        {USER_GROUPS.map((group) => {
          const Icon = group.icon;
          const isActive = group.id === activeGroup.id;
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedId(group.id)}
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition duration-200 ${
                isActive
                  ? "border-indigo-600 bg-indigo-50 text-indigo-900 shadow-[0_8px_24px_-12px_rgba(79,70,229,0.5)]"
                  : "border-slate-200 bg-white text-ink-soft hover:border-indigo-200 hover:text-ink"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? "text-indigo-600" : "text-slate-400"
                }`}
                aria-hidden="true"
              />
              {group.label}
            </button>
          );
        })}
      </div>

      <div
        key={activeGroup.id}
        aria-live="polite"
        className="animate-ui-fade-up rounded-3xl border border-slate-200/90 bg-mist p-6 sm:p-8 lg:col-span-8"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ink text-white">
            <ActiveIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-ink">
              {activeGroup.label}
            </h3>
            <p className="mt-1 text-sm leading-6 text-ink-soft">
              {activeGroup.summary}
            </p>
          </div>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {activeGroup.capabilities.map((capability) => (
            <li
              key={capability}
              className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white p-4 text-sm leading-5 text-slate-700"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600"
                aria-hidden="true"
              />
              <span>{capability}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
