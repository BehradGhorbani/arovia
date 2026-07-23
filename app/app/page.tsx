"use client";

import Link from "next/link";
import { ArrowRight, Layers3, Target } from "lucide-react";
import { useAppShell } from "@/components/app-shell/AppShellProvider";
import { ModuleIcon } from "@/components/ui/ModuleIcon";

export default function HomePage() {
  const { activeDefinition, firstName, profile } = useAppShell();
  return (
    <div className="page-enter mx-auto max-w-5xl">
      <p className="text-sm font-bold text-[var(--module-ink)]">Your home</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Good to see you, {firstName}.</h1>
      <p className="mt-2 text-[var(--muted)]">Everything important is now one page away.</p>

      <section className={`module-pattern pattern-${activeDefinition.pattern} card-shadow mt-7 rounded-[2rem] border border-black/5 bg-white/92 p-6 sm:p-9`}>
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--module-soft)] px-3 py-1.5 text-xs font-extrabold uppercase tracking-[.12em] text-[var(--module-ink)]"><ModuleIcon name={activeDefinition.icon} size={15} /> Current mode</span>
        <div className="mt-8 flex items-end justify-between gap-6">
          <div><h2 className="text-3xl font-semibold tracking-[-.04em] text-[var(--module-ink)] sm:text-5xl">{activeDefinition.label}</h2><p className="mt-3 max-w-xl leading-7 text-[var(--muted)]">{activeDefinition.description}</p></div>
          <div className="hidden size-20 shrink-0 place-items-center rounded-[1.6rem] bg-[var(--module-soft)] text-[var(--module-ink)] sm:grid"><ModuleIcon name={activeDefinition.icon} size={36} /></div>
        </div>
        <Link href="/app/modules" className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--module-ink)] px-5 text-sm font-bold text-white">Open module page <ArrowRight size={16} /></Link>
      </section>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Link href="/app/modules" className="rounded-[1.5rem] border border-black/7 bg-white/90 p-6 transition hover:-translate-y-0.5"><Layers3 className="text-[var(--module-ink)]" /><h2 className="mt-6 text-xl font-bold">Modules</h2><p className="mt-2 leading-7 text-[var(--muted)]">View your current health space and change its atmosphere.</p></Link>
        <Link href="/app/goals" className="rounded-[1.5rem] border border-black/7 bg-white/90 p-6 transition hover:-translate-y-0.5"><Target className="text-[var(--module-ink)]" /><h2 className="mt-6 text-xl font-bold">Your goals</h2><p className="mt-2 leading-7 text-[var(--muted)]">Review {profile.selectedModules.length || 1} selected focus {profile.selectedModules.length === 1 ? "area" : "areas"}.</p></Link>
      </div>
    </div>
  );
}
