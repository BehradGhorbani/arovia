"use client";

import Link from "next/link";
import { ArrowRight, LogOut, ShieldCheck, UserRound } from "lucide-react";
import { useAppShell } from "@/components/app-shell/AppShellProvider";

export default function ProfilePage() {
  const { firstName, session, logout } = useAppShell();
  return (
    <div className="page-enter mx-auto max-w-3xl">
      <p className="text-sm font-bold text-[var(--module-ink)]">Profile</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Your prototype account</h1>
      <section className="mt-7 rounded-[1.7rem] border border-black/7 bg-white/92 p-6 sm:p-8"><div className="grid size-16 place-items-center rounded-[1.4rem] bg-[var(--module-soft)] text-[var(--module-ink)]"><UserRound size={28} /></div><h2 className="mt-6 text-2xl font-bold">{firstName}</h2><p className="mt-1 text-[var(--muted)]">{session.email}</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/onboarding" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-white px-5 text-sm font-bold">Personalize <ArrowRight size={15} /></Link><button onClick={logout} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--module-ink)] px-5 text-sm font-bold text-white">Log out <LogOut size={15} /></button></div></section>
      <section className="mt-5 rounded-[1.5rem] bg-[var(--module-ink)] p-6 text-white"><p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.13em] text-white/60"><ShieldCheck size={16} /> Prototype privacy</p><p className="mt-4 leading-7 text-white/85">Your mock session and personalization are stored only in this browser. This prototype is not a substitute for professional medical advice.</p></section>
    </div>
  );
}
