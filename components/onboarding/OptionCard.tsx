"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";

export function OptionCard({ selected, onClick, children, mode = "radio", disabled = false }: { selected: boolean; onClick: () => void; children: ReactNode; mode?: "radio" | "checkbox"; disabled?: boolean }) {
  return <button type="button" role={mode} aria-checked={selected} disabled={disabled} onClick={onClick} className={`flex min-h-16 w-full items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left font-bold transition ${selected ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand-dark)]" : "border-[var(--border)] bg-white hover:border-[#9aaca7]"} disabled:cursor-not-allowed disabled:opacity-45`}><span className={`grid size-6 shrink-0 place-items-center rounded-full border-2 ${selected ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-[#a6b0ad]"}`}>{selected && <Check size={14} strokeWidth={3}/>}</span><span>{children}</span></button>;
}
