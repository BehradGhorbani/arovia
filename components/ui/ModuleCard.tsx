import type { CSSProperties } from "react";
import type { ModuleDefinition } from "@/lib/modules";
import { ModuleIcon } from "./ModuleIcon";

export function moduleStyle(module: ModuleDefinition): CSSProperties {
  return { "--module-accent": module.accent, "--module-soft": module.soft, "--module-ink": module.ink } as CSSProperties;
}

export function ModuleCard({ module, compact = false }: { module: ModuleDefinition; compact?: boolean }) {
  return (
    <article style={moduleStyle(module)} className={`module-pattern pattern-${module.pattern} rounded-[1.5rem] border border-black/6 bg-white ${compact ? "p-5" : "min-h-64 p-6"}`}>
      <div className="mb-8 grid size-12 place-items-center rounded-2xl bg-[var(--module-soft)] text-[var(--module-ink)]"><ModuleIcon name={module.icon} /></div>
      <h3 className="text-xl font-bold tracking-[-.025em]">{module.label}</h3>
      <p className="mt-2 max-w-[28ch] leading-7 text-[var(--muted)]">{module.description}</p>
    </article>
  );
}
