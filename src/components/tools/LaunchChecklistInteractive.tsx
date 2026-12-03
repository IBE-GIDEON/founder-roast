"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import type { LaunchChecklistGroup } from "@/lib/programmatic";

export function LaunchChecklistInteractive({
  slug,
  groups,
}: {
  slug: string;
  groups: LaunchChecklistGroup[];
}) {
  const storageKey = `fr_checklist_${slug}`;
  const allItems = groups.flatMap((g) => g.items);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setChecked(JSON.parse(saved) as Record<string, boolean>);
    } catch {}
  }, [storageKey]);

  function toggle(id: string) {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function resetAll() {
    setChecked({});
    try {
      localStorage.removeItem(storageKey);
    } catch {}
  }

  const doneCount = allItems.filter((i) => checked[i.id]).length;
  const pct = allItems.length ? Math.round((doneCount / allItems.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Live Progress Bar */}
      <div className="rounded-xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">Launch Readiness Progress</p>
            <p className="mt-0.5 text-[15px] font-semibold text-ink">
              {doneCount} of {allItems.length} steps complete ({pct}%)
              {pct === 100 && (
                <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-[#ecfdf3] px-2.5 py-0.5 text-[11.5px] font-medium text-[#067647]">
                  <CheckCircle2 size={12} aria-hidden="true" /> Launch ready!
                </span>
              )}
            </p>
          </div>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-[12px] font-medium text-muted hover:text-ink"
            >
              <RotateCcw size={12} aria-hidden="true" /> Reset checklist
            </button>
          )}
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e6e9ef]">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${pct}%`, background: pct === 100 ? "#12b76a" : "#2c5fa8" }}
          />
        </div>
        <p className="mt-2 text-[12px] text-faint">Progress saves automatically in your browser so you can bookmark and return.</p>
      </div>

      {/* Interactive Phases */}
      {groups.map((group) => {
        const groupDone = group.items.filter((i) => checked[i.id]).length;
        return (
          <section key={group.phase} className="overflow-hidden rounded-xl border border-line bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-line bg-[#fafbfc] px-5 py-3.5">
              <h2 className="text-[16px] font-semibold text-ink">{group.phase}</h2>
              <span className="font-mono text-[12px] text-muted">
                {groupDone}/{group.items.length}
              </span>
            </div>
            <ul className="divide-y divide-line">
              {group.items.map((item) => {
                const isDone = !!checked[item.id];
                return (
                  <li key={item.id}>
                    <label
                      className={`flex cursor-pointer items-start gap-3.5 px-5 py-4 transition ${
                        isDone ? "bg-[#f6fef9]" : "hover:bg-[#fafbfc]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggle(item.id)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#0e1116]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className={`text-[14.5px] font-medium leading-snug ${isDone ? "text-muted line-through" : "text-ink"}`}>
                          {item.task}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted">{item.why}</p>
                      </div>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
