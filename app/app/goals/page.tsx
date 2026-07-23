"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAppShell } from "@/components/app-shell/AppShellProvider";
import { ModuleIcon } from "@/components/ui/ModuleIcon";
import { getModule } from "@/lib/modules";
import type { ModuleId } from "@/types";

export default function GoalsPage() {
  const { profile } = useAppShell();
  const goals = profile.selectedModules.length ? profile.selectedModules : ["general" as ModuleId];
  return (
    <div className="page-enter mx-auto max-w-3xl">
      <p className="text-sm font-bold text-[var(--module-ink)]">Goals</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Your selected focus areas</h1>
      <p className="mt-2 text-[var(--muted)]">These choices remain consistent when you move between modules.</p>
      <div className="mt-7 space-y-3">{goals.map((id) => { const definition = getModule(id); return <article key={id} className="flex items-center gap-4 rounded-[1.4rem] border border-black/7 bg-white/92 p-5"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--module-soft)] text-[var(--module-ink)]"><ModuleIcon name={definition.icon} /></span><div><h2 className="font-bold">{definition.shortGoal}</h2><p className="mt-1 text-sm leading-6 text-[var(--muted)]">{definition.description}</p></div></article>; })}</div>
      <Link href="/onboarding" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--module-ink)] px-6 font-bold text-white">Edit personalization <ArrowRight size={17} /></Link>
    </div>
  );
}
