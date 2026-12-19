import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";

function CommandPaletteDialog({ onClose, items = [] }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredItems = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;

    return items.filter((item) => {
      const haystack = [item.label, item.group, item.keywords, item.to]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [items, query]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!listRef.current) return;
    const activeButton = listRef.current.querySelector(
      `[data-palette-index="${activeIndex}"]`,
    );
    if (activeButton && typeof activeButton.scrollIntoView === "function") {
      activeButton.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  function handleSelect(item) {
    if (!item) return;
    onClose();
    navigate(item.to);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredItems.length === 0) return;
      setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredItems.length === 0) return;
      setActiveIndex(
        (prev) => (prev - 1 + filteredItems.length) % filteredItems.length,
      );
      return;
    }

    if (event.key === "Enter") {
      const selected = filteredItems[activeIndex];
      if (selected) {
        event.preventDefault();
        handleSelect(selected);
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/45 px-4 pt-[10vh] backdrop-blur-xs sm:pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Global workspace search"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="animate-ui-scale-in w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-200/90 px-4 py-3.5">
          <Search
            className="h-4 w-4 shrink-0 text-slate-400"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search workspace modules and pages..."
            aria-label="Search modules and destinations"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              className="rounded-md px-1.5 py-0.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={listRef}
          role="listbox"
          aria-label="Matching modules"
          className="sidebar-scroll max-h-[55vh] overflow-y-auto p-2"
        >
          {filteredItems.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-slate-700">
                No matching modules found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try another keyword such as profile, resume, jobs, or readiness.
              </p>
            </div>
          ) : (
            <ul className="space-y-0.5">
              {filteredItems.map((item, index) => {
                const Icon = item.icon;
                const isSelected = index === activeIndex;
                return (
                  <li key={item.to}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      data-palette-index={index}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => handleSelect(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        isSelected
                          ? "bg-blue-50 text-blue-900"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition ${
                            isSelected
                              ? "border-blue-200 bg-white text-blue-600"
                              : "border-slate-200/80 bg-slate-50 text-slate-500"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-900">
                            {item.label}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {item.group}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {isSelected ? (
                          <span className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-white px-2 py-0.5 text-[11px] font-medium text-blue-700">
                            Open
                            <CornerDownLeft
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          </span>
                        ) : (
                          <ArrowRight
                            className="h-4 w-4 text-slate-300"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/90 bg-slate-50/80 px-4 py-2.5 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
                ↑↓
              </kbd>{" "}
              Navigate
            </span>
            <span>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
                Enter
              </kbd>{" "}
              Open
            </span>
            <span>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
                Esc
              </kbd>{" "}
              Close
            </span>
          </div>
          <span>
            {filteredItems.length} accessible{" "}
            {filteredItems.length === 1 ? "destination" : "destinations"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function CommandPalette({ isOpen, onClose, items = [] }) {
  if (!isOpen) return null;
  return <CommandPaletteDialog onClose={onClose} items={items} />;
}
