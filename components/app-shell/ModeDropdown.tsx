"use client";

import { useRef } from "react";
import { Check, ChevronDown } from "lucide-react";
import type { ModuleId } from "@/types";
import { getModule, MODULES } from "@/lib/modules";
import { ModuleIcon } from "@/components/ui/ModuleIcon";

export function ModeDropdown({ active, onChange }: { active: ModuleId; onChange: (id: ModuleId) => void }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const current = getModule(active);

  function select(id: ModuleId) {
    onChange(id);
    detailsRef.current?.removeAttribute("open");
  }

  return (
    <details ref={detailsRef} className="mode-dropdown relative">
      <summary className="flex min-h-16 list-none items-center gap-3 rounded-2xl border border-black/8 bg-white/90 px-4 text-left shadow-sm backdrop-blur transition hover:border-[var(--module-accent)]">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--module-soft)] text-[var(--module-ink)]">
          <ModuleIcon name={current.icon} size={21} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[.68rem] font-extrabold uppercase tracking-[.13em] text-[var(--muted)]">Current space</span>
          <span className="mt-0.5 block truncate font-bold text-[var(--module-ink)]">{current.label}</span>
        </span>
        <ChevronDown className="mode-chevron shrink-0 text-[var(--muted)] transition" size={19} aria-hidden="true" />
      </summary>
      <div className="absolute right-0 z-40 mt-2 w-[min(22rem,calc(100vw-2rem))] rounded-[1.4rem] border border-black/8 bg-white p-2 shadow-[0_24px_70px_rgba(25,49,43,.18)]">
        <p className="px-3 pb-2 pt-2 text-xs font-extrabold uppercase tracking-[.13em] text-[var(--muted)]">Switch health space</p>
        <div role="listbox" aria-label="Choose health space" className="max-h-[min(28rem,60vh)] overflow-y-auto">
          {MODULES.map((definition) => {
            const selected = definition.id === active;
            return (
              <button
                key={definition.id}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => select(definition.id)}
                className={`flex min-h-14 w-full items-center gap-3 rounded-xl px-3 text-left transition ${selected ? "bg-[var(--module-soft)] text-[var(--module-ink)]" : "hover:bg-[var(--surface-muted)]"}`}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--surface-muted)]">
                  <ModuleIcon name={definition.icon} size={19} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{definition.label}</span>
                  <span className="block truncate text-xs font-normal text-[var(--muted)]">{definition.shortGoal}</span>
                </span>
                {selected && <Check size={18} strokeWidth={2.5} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>
    </details>
  );
}
