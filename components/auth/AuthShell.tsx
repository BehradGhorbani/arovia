import type { ReactNode } from "react";
import Link from "next/link";
import { AppLogo } from "@/components/ui/AppLogo";

export function AuthShell({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode }) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[.85fr_1.15fr]">
      <section className="flex flex-col bg-[#163b34] p-6 text-white sm:p-10 lg:p-14">
        <AppLogo />
        <div className="my-auto hidden max-w-lg py-20 lg:block"><p className="text-sm font-bold uppercase tracking-[.15em] text-[#91c8bb]">A calmer place to begin</p><p className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-.05em]">One home for the ways you care for yourself.</p><div className="mt-12 flex gap-3" aria-hidden="true"><span className="h-24 w-24 rounded-full bg-[#d7ab79]"/><span className="h-24 w-36 rounded-full bg-[#779f98]"/><span className="h-24 w-20 rounded-full bg-[#7e86b0]"/></div></div>
        <p className="hidden text-sm text-white/55 lg:block">Personalized by you. Flexible by design.</p>
      </section>
      <section className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="page-enter w-full max-w-[460px]">
          <p className="eyebrow">{eyebrow}</p><h1 className="mt-3 text-4xl font-semibold tracking-[-.045em]">{title}</h1><p className="mt-3 leading-7 text-[var(--muted)]">{description}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-center text-sm text-[var(--muted)]">By continuing, you’re using a frontend-only prototype. <Link href="/privacy" className="underline">Learn more</Link>.</p>
        </div>
      </section>
    </main>
  );
}
