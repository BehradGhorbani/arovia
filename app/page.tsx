import Link from "next/link";
import { ArrowRight, Check, Layers3, LockKeyhole, RefreshCw, SlidersHorizontal } from "lucide-react";
import { AppLogo } from "@/components/ui/AppLogo";
import { ModuleCard } from "@/components/ui/ModuleCard";
import { HeroArt } from "@/components/marketing/HeroArt";
import { MODULES } from "@/lib/modules";
import { BRAND } from "@/lib/brand";

export default function LandingPage() {
  return (
    <main className="overflow-hidden">
      <header className="container flex h-20 items-center justify-between">
        <AppLogo />
        <nav className="hidden items-center gap-7 text-sm font-semibold text-[var(--muted)] md:flex" aria-label="Main navigation">
          <a href="#features">Features</a><a href="#how">How it works</a><a href="#privacy">Privacy</a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/login" className="px-3 py-2 text-sm font-bold">Sign in</Link>
          <Link href="/signup" className="hidden rounded-full bg-[var(--brand)] px-5 py-2.5 text-sm font-bold text-white sm:block">Create account</Link>
        </div>
      </header>

      <section className="container grid min-h-[calc(100vh-5rem)] items-center gap-4 py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <div className="relative z-10">
          <p className="eyebrow">Your wellbeing, in one place</p>
          <h1 className="text-balance mt-5 max-w-[750px] text-[clamp(3.2rem,8vw,6.7rem)] font-semibold leading-[.91] tracking-[-.07em]">Your health, organized around you.</h1>
          <p className="mt-7 max-w-[610px] text-lg leading-8 text-[var(--muted)]">Bring healthier habits, nutrition, movement, mindfulness, cycle tracking, sleep, and smoking support into one flexible experience.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-7 py-3.5 font-bold text-white">Create my plan <ArrowRight size={18} /></Link>
            <a href="#how" className="inline-flex min-h-13 items-center justify-center rounded-full border border-[var(--border)] bg-white px-7 py-3.5 font-bold">See how it works</a>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-[var(--muted)]"><Check size={16} /> Start with what matters. Change anytime.</p>
        </div>
        <HeroArt />
      </section>

      <section id="features" className="bg-[#eeece4] py-24">
        <div className="container">
          <div className="max-w-2xl"><p className="eyebrow">Seven spaces, one rhythm</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">A different feel for every part of you.</h2><p className="mt-5 text-lg leading-8 text-[var(--muted)]">Each space has its own character, while everything stays calm, consistent, and easy to find.</p></div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((module, index) => <div key={module.id} className={index === 6 ? "sm:col-span-2 lg:col-span-1" : ""}><ModuleCard module={module} /></div>)}
          </div>
        </div>
      </section>

      <section className="container grid gap-12 py-28 lg:grid-cols-2 lg:items-center">
        <div className="rounded-[2rem] bg-[#193b34] p-8 text-white sm:p-12">
          <div className="grid grid-cols-2 gap-3">
            {MODULES.slice(0, 4).map((module, index) => <div key={module.id} className={`rounded-2xl bg-white/${index === 0 ? "20" : "8"} p-5 ${index === 0 ? "col-span-2" : ""}`}><p className="text-xs font-bold uppercase tracking-widest text-white/55">{index === 0 ? "Your starting space" : "Always one tap away"}</p><p className="mt-3 font-bold">{module.label}</p></div>)}
          </div>
        </div>
        <div><p className="eyebrow">One app, different spaces</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Start focused. Stay flexible.</h2><p className="mt-5 text-lg leading-8 text-[var(--muted)]">Choose what matters most today and we’ll place it first. Every other space remains close by, so the app can change as your needs do.</p><div className="mt-8 space-y-4"><InfoRow icon={SlidersHorizontal} title="Made around your priorities" /><InfoRow icon={RefreshCw} title="Switch your space anytime" /><InfoRow icon={Layers3} title="One calm, connected experience" /></div></div>
      </section>

      <section id="how" className="border-y border-[var(--border)] bg-white py-24">
        <div className="container"><p className="eyebrow text-center">How it works</p><h2 className="mt-4 text-center text-4xl font-semibold tracking-[-.045em]">A useful starting point in minutes.</h2><div className="mt-14 grid gap-9 md:grid-cols-3">{[
          ["01", "Tell us what matters", "Choose up to three areas you’d like to make space for."],
          ["02", "Start with the right space", "A few quick answers shape a simple, focused home."],
          ["03", "Switch whenever needs change", "Every health space stays available without starting over."],
        ].map(([n, title, copy]) => <div key={n}><span className="grid size-11 place-items-center rounded-full bg-[var(--brand-soft)] text-sm font-extrabold text-[var(--brand)]">{n}</span><h3 className="mt-6 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-[var(--muted)]">{copy}</p></div>)}</div></div>
      </section>

      <section id="privacy" className="container grid gap-12 py-24 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div className="grid size-24 place-items-center rounded-[2rem] bg-[var(--brand-soft)] text-[var(--brand)]"><LockKeyhole size={40} strokeWidth={1.5} /></div>
        <div><p className="eyebrow">Privacy, without the fine-print feeling</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.045em]">Your choices should feel like yours.</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">This prototype keeps your session and personalization on this device. It does not connect to a health provider or collect detailed health records. Before a production launch, secure authentication, storage, and a complete privacy policy would replace this local prototype.</p><Link href="/privacy" className="mt-7 inline-flex items-center gap-2 font-bold text-[var(--brand)]">Read our prototype privacy note <ArrowRight size={17} /></Link></div>
      </section>

      <section className="container pb-12"><div className="rounded-[2.5rem] bg-[var(--brand)] px-6 py-16 text-center text-white sm:px-12"><h2 className="text-balance text-4xl font-semibold tracking-[-.045em] sm:text-5xl">Make space for what matters today.</h2><p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/75">A calmer way to bring your wellbeing together starts with a few simple choices.</p><Link href="/signup" className="mt-8 inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-[var(--brand)]">Create my plan <ArrowRight size={18} /></Link></div></section>

      <footer className="container flex flex-col gap-5 border-t border-[var(--border)] py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between"><AppLogo /><p>© {new Date().getFullYear()} {BRAND.name}. Prototype experience.</p><div className="flex gap-5"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></footer>
    </main>
  );
}

function InfoRow({ icon: Icon, title }: { icon: typeof Layers3; title: string }) { return <div className="flex items-center gap-4"><span className="grid size-10 place-items-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]"><Icon size={19} /></span><span className="font-bold">{title}</span></div>; }
