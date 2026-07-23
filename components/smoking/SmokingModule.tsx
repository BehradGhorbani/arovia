"use client";

import { useEffect, useState } from "react";
import { CigaretteOff, LoaderCircle } from "lucide-react";
import { useAppShell } from "@/components/app-shell/AppShellProvider";
import { SmokingDashboard } from "@/components/smoking/SmokingDashboard";
import { SmokingProgramForm } from "@/components/smoking/SmokingProgramForm";
import { storage } from "@/lib/storage";
import type { SmokingProgram, SmokingProgramData } from "@/types";

export function SmokingModule() {
  const { session, firstName } = useAppShell();
  const [data, setData] = useState<SmokingProgramData | null>(null);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setData(storage.getSmokingProgram(session.email));
    setReady(true);
  }, [session.email]);

  function persist(next: SmokingProgramData) {
    setData(next);
    storage.setSmokingProgram(session.email, next);
  }

  function saveProgram(program: SmokingProgram) {
    persist({ program, checkIns: data?.checkIns ?? [], cravings: data?.cravings ?? [] });
    setEditing(false);
  }

  if (!ready) return <div className="grid min-h-80 place-items-center"><LoaderCircle className="animate-spin text-[var(--module-ink)]" aria-label="Loading quit-smoking program" /></div>;

  if (!data || editing) {
    return (
      <div className="page-enter mx-auto max-w-4xl">
        {!editing && <div className="mb-7"><p className="text-sm font-bold text-[var(--module-ink)]">Quit Smoking</p><h1 className="mt-2 text-balance text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Let’s build a plan that fits you, {firstName}.</h1><p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">Create a private, flexible program to reduce or quit, track each day, understand cravings, and see your progress.</p><div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--module-soft)] px-3 py-1.5 text-xs font-bold text-[var(--module-ink)]"><CigaretteOff size={15} /> Usually takes about 2 minutes</div></div>}
        <SmokingProgramForm initial={editing ? data?.program : undefined} onSave={saveProgram} onCancel={editing ? () => setEditing(false) : undefined} />
      </div>
    );
  }

  return <div className="page-enter mx-auto max-w-5xl"><SmokingDashboard data={data} onChange={persist} onEdit={() => setEditing(true)} /></div>;
}
