"use client";

import { useAppShell } from "@/components/app-shell/AppShellProvider";
import { ModuleIcon } from "@/components/ui/ModuleIcon";
import { SmokingModule } from "@/components/smoking/SmokingModule";

export default function ModulesPage() {
  const { activeDefinition } = useAppShell();
  if (activeDefinition.id === "smoking") return <SmokingModule />;
  return (
    <div className="page-enter mx-auto max-w-5xl">
      <p className="text-sm font-bold text-[var(--module-ink)]">Modules</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Your {activeDefinition.label} space</h1>
      <p className="mt-2 text-[var(--muted)]">Use the dropdown above to change modules. The page structure stays familiar while the visual atmosphere changes.</p>

      <section aria-label={`${activeDefinition.label} module preview`} className={`module-pattern pattern-${activeDefinition.pattern} card-shadow mt-7 rounded-[2rem] border border-black/5 bg-white/92 p-6 sm:p-10`}>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full bg-[var(--module-soft)] px-3 py-1.5 text-xs font-extrabold uppercase tracking-[.12em] text-[var(--module-ink)]"><ModuleIcon name={activeDefinition.icon} size={15} /> Module preview</span><h2 className="mt-7 text-balance text-4xl font-semibold tracking-[-.05em] text-[var(--module-ink)] sm:text-6xl">Your {activeDefinition.label} space</h2><p className="mt-5 max-w-xl text-lg leading-8 text-[var(--muted)]">{activeDefinition.description}</p></div>
          <div className="grid size-24 shrink-0 place-items-center rounded-[2rem] bg-[var(--module-soft)] text-[var(--module-ink)] sm:size-32"><ModuleIcon name={activeDefinition.icon} size={48} /></div>
        </div>
        <div className="mt-12 rounded-2xl border border-dashed border-[var(--module-accent)]/40 bg-[var(--module-soft)]/45 p-6 sm:p-8"><p className="font-bold text-[var(--module-ink)]">Your {activeDefinition.label} space is ready for the next development phase.</p><p className="mt-2 leading-7 text-[var(--muted)]">Tools and activities will live here later. This prototype only demonstrates navigation and personalization.</p></div>
      </section>
    </div>
  );
}
