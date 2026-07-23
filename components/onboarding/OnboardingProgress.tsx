import { Check } from "lucide-react";

export function OnboardingProgress({ current, total, known }: { current: number; total: number; known: boolean }) {
  if (!known) return <div className="flex items-center gap-3" aria-label="Personalization starting point"><span className="grid size-7 place-items-center rounded-full bg-[var(--brand)] text-white"><Check size={15}/></span><span className="text-sm font-bold text-[var(--muted)]">Getting started</span></div>;
  const visibleCurrent = Math.min(current + 1, total); const progress = (visibleCurrent / total) * 100;
  return <div aria-label={`Step ${visibleCurrent} of ${total}`}><div className="mb-2 flex items-center justify-between text-xs font-bold text-[var(--muted)]"><span>Personalizing your home</span><span>Step {visibleCurrent} of {total}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-[#dfe4e1]"><div className="h-full rounded-full bg-[var(--brand)] transition-[width]" style={{ width: `${progress}%` }}/></div></div>;
}
