"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarCheck2, Check, ChevronDown, CircleDollarSign, Flame, HeartPulse, Lightbulb, Pencil, Plus, Save, ShieldCheck, TrendingDown } from "lucide-react";
import { calculateSmokingProgress, currencySymbol, formatTargetDate, todayKey, upsertCheckIn } from "@/lib/smoking";
import type { CravingIntensity, SmokingCravingLog, SmokingProgramData } from "@/types";

const TRIGGERS = ["Stress", "After a meal", "Social situation", "Coffee or alcohol", "Boredom", "Routine", "Other"];

export function SmokingDashboard({ data, onChange, onEdit }: { data: SmokingProgramData; onChange: (data: SmokingProgramData) => void; onEdit: () => void }) {
  const today = todayKey();
  const existingCheckIn = data.checkIns.find((item) => item.date === today);
  const [cigarettes, setCigarettes] = useState(String(existingCheckIn?.cigarettesSmoked ?? ""));
  const [note, setNote] = useState(existingCheckIn?.note ?? "");
  const [checkInSaved, setCheckInSaved] = useState(Boolean(existingCheckIn));
  const [showCraving, setShowCraving] = useState(false);
  const [intensity, setIntensity] = useState<CravingIntensity>(3);
  const [trigger, setTrigger] = useState("Stress");
  const [response, setResponse] = useState("");
  const [cravingSaved, setCravingSaved] = useState(false);
  const progress = useMemo(() => calculateSmokingProgress(data, today), [data, today]);
  const symbol = currencySymbol(data.program.currency);

  useEffect(() => {
    const latest = data.checkIns.find((item) => item.date === today);
    setCigarettes(String(latest?.cigarettesSmoked ?? ""));
    setNote(latest?.note ?? "");
    setCheckInSaved(Boolean(latest));
  }, [data.checkIns, today]);

  function saveCheckIn() {
    const amount = Number(cigarettes);
    if (!Number.isFinite(amount) || amount < 0) return;
    onChange({
      ...data,
      checkIns: upsertCheckIn(data.checkIns, { date: today, cigarettesSmoked: amount, note: note.trim() || undefined, createdAt: new Date().toISOString() }),
    });
    setCheckInSaved(true);
  }

  function saveCraving() {
    const log: SmokingCravingLog = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), intensity, trigger, response: response.trim() || undefined };
    onChange({ ...data, cravings: [log, ...data.cravings] });
    setResponse("");
    setCravingSaved(true);
    window.setTimeout(() => { setCravingSaved(false); setShowCraving(false); }, 900);
  }

  const headline = progress.daysToTarget > 0
    ? `${progress.daysToTarget} ${progress.daysToTarget === 1 ? "day" : "days"} to ${data.program.goal === "quit" ? "your quit date" : "your target"}`
    : progress.daysToTarget === 0
      ? `${data.program.goal === "quit" ? "Quit" : "Target"} day is today`
      : `${Math.abs(progress.daysToTarget)} ${Math.abs(progress.daysToTarget) === 1 ? "day" : "days"} since your target date`;

  return (
    <div className="space-y-5">
      <section className="module-pattern pattern-sunrise overflow-hidden rounded-[2rem] bg-[var(--module-ink)] p-6 text-white shadow-[0_22px_60px_rgba(108,52,22,.20)] sm:p-9">
        <div className="relative z-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[.13em] text-white/80"><CalendarCheck2 size={15} /> Your active program</span>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-[-.05em] sm:text-5xl">{headline}</h1>
            <p className="mt-3 leading-7 text-white/70">Today’s guide: no more than <strong className="text-white">{progress.todayTarget} {progress.todayTarget === 1 ? "cigarette" : "cigarettes"}</strong>.</p>
          </div>
          <button type="button" onClick={onEdit} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-white/20 bg-white/10 px-5 text-sm font-bold hover:bg-white/15"><Pencil size={15} /> Edit plan</button>
        </div>
        <div className="relative z-10 mt-9">
          <div className="flex justify-between text-xs font-bold text-white/65"><span>{formatTargetDate(data.program.startDate)}</span><span>{progress.progressPercent}% of timeline</span><span>{formatTargetDate(data.program.targetDate)}</span></div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-[#f4aa62] transition-all" style={{ width: `${progress.progressPercent}%` }} /></div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat icon={<TrendingDown />} value={String(progress.cigarettesAvoided)} label="Cigarettes avoided" detail="From your check-ins" />
        <Stat icon={<CircleDollarSign />} value={`${symbol}${progress.moneySaved.toFixed(2)}`} label="Estimated saved" detail="Compared with your baseline" />
        <Stat icon={<Flame />} value={String(progress.checkInCount)} label="Days checked in" detail="Each check-in builds insight" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
        <section className="rounded-[1.7rem] border border-black/7 bg-white p-6 sm:p-7">
          <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-extrabold uppercase tracking-[.13em] text-[var(--module-ink)]">Daily check-in</p><h2 className="mt-2 text-2xl font-bold">How did today go?</h2></div>{checkInSaved && <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-800"><Check size={14} /> Logged</span>}</div>
          <p className="mt-2 leading-7 text-[var(--muted)]">Record the day honestly—this is information, not a grade.</p>
          <label className="mt-6 block"><span className="mb-2 block text-sm font-bold">Cigarettes smoked today</span><input aria-label="Cigarettes smoked today" min="0" max="200" type="number" inputMode="numeric" value={cigarettes} onChange={(event) => { setCigarettes(event.target.value); setCheckInSaved(false); }} className="smoking-input text-2xl font-bold" placeholder="0" /></label>
          <label className="mt-4 block"><span className="mb-2 block text-sm font-bold">A note (optional)</span><textarea maxLength={240} value={note} onChange={(event) => { setNote(event.target.value); setCheckInSaved(false); }} className="smoking-input min-h-24 resize-y" placeholder="What helped or made today difficult?" /></label>
          <button type="button" disabled={cigarettes === "" || Number(cigarettes) < 0} onClick={saveCheckIn} className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--module-ink)] px-5 text-sm font-bold text-white disabled:opacity-40"><Save size={16} /> {existingCheckIn ? "Update check-in" : "Save check-in"}</button>
        </section>

        <div className="space-y-5">
          <section className="rounded-[1.7rem] border border-black/7 bg-[#fff8ed] p-6">
            <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-white text-[var(--module-ink)]"><HeartPulse size={21} /></span><div><p className="text-xs font-extrabold uppercase tracking-[.13em] text-[var(--module-ink)]">In the moment</p><h2 className="mt-0.5 text-xl font-bold">Having a craving?</h2></div></div>
            <p className="mt-4 text-sm leading-6 text-[var(--muted)]">Pause, take a slow breath, and give the urge a few minutes to pass. Log it to spot patterns over time.</p>
            <button type="button" onClick={() => setShowCraving((current) => !current)} aria-expanded={showCraving} className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--module-accent)] bg-white px-5 text-sm font-bold text-[var(--module-ink)]"><Plus size={16} /> Log a craving <ChevronDown size={16} className={`transition ${showCraving ? "rotate-180" : ""}`} /></button>
            {showCraving && <div className="mt-5 border-t border-black/8 pt-5"><fieldset><legend className="text-sm font-bold">Intensity</legend><div className="mt-2 grid grid-cols-5 gap-2">{([1, 2, 3, 4, 5] as CravingIntensity[]).map((value) => <button type="button" key={value} aria-label={`Intensity ${value} of 5`} aria-pressed={intensity === value} onClick={() => setIntensity(value)} className={`grid aspect-square place-items-center rounded-xl text-sm font-bold ${intensity === value ? "bg-[var(--module-accent)] text-white" : "bg-white"}`}>{value}</button>)}</div></fieldset><label className="mt-4 block"><span className="mb-2 block text-sm font-bold">What triggered it?</span><select value={trigger} onChange={(event) => setTrigger(event.target.value)} className="smoking-input">{TRIGGERS.map((item) => <option key={item}>{item}</option>)}</select></label><label className="mt-4 block"><span className="mb-2 block text-sm font-bold">What did you do? (optional)</span><input maxLength={120} value={response} onChange={(event) => setResponse(event.target.value)} className="smoking-input" placeholder="Walked, drank water…" /></label><button type="button" onClick={saveCraving} className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-[var(--module-ink)] px-4 text-sm font-bold text-white">{cravingSaved ? <><Check size={16} /> Saved</> : "Save craving"}</button></div>}
          </section>

          <section className="rounded-[1.7rem] border border-black/7 bg-white p-6"><p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.13em] text-[var(--module-ink)]"><Lightbulb size={16} /> Try this today</p><h2 className="mt-3 text-xl font-bold">Change one familiar cue</h2><p className="mt-2 text-sm leading-6 text-[var(--muted)]">If you usually smoke with coffee, try having it in a different place or pair it with a short walk.</p></section>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-[1.7rem] border border-black/7 bg-white p-6 sm:p-7"><h2 className="text-xl font-bold">Your reasons</h2>{data.program.reasons.length ? <ul className="mt-4 space-y-3">{data.program.reasons.map((reason) => <li key={reason} className="flex items-start gap-3 text-sm leading-6"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[var(--module-soft)] text-[var(--module-ink)]"><Check size={12} /></span>{reason}</li>)}</ul> : <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Add a personal reason when you edit your plan. It can help reconnect you with what matters.</p>}</section>
        <section className="rounded-[1.7rem] border border-black/7 bg-white p-6 sm:p-7"><h2 className="text-xl font-bold">Recent activity</h2>{data.checkIns.length || data.cravings.length ? <RecentActivity data={data} /> : <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Your check-ins and craving logs will appear here.</p>}</section>
      </div>

      <aside className="flex items-start gap-3 rounded-[1.4rem] border border-black/7 bg-white/70 p-5 text-sm leading-6 text-[var(--muted)]"><ShieldCheck className="mt-0.5 shrink-0 text-[var(--module-ink)]" size={19} /><p>This tool supports self-reflection and does not replace medical care. A doctor or qualified quit-smoking professional can help you choose safe, effective support—especially if quitting feels difficult or affects your mood.</p></aside>
    </div>
  );
}

function Stat({ icon, value, label, detail }: { icon: React.ReactNode; value: string; label: string; detail: string }) {
  return <section className="rounded-[1.5rem] border border-black/7 bg-white p-5"><span className="grid size-10 place-items-center rounded-xl bg-[var(--module-soft)] text-[var(--module-ink)]">{icon}</span><p className="mt-5 text-3xl font-semibold tracking-[-.04em]">{value}</p><p className="mt-1 font-bold">{label}</p><p className="mt-1 text-xs text-[var(--muted)]">{detail}</p></section>;
}

function RecentActivity({ data }: { data: SmokingProgramData }) {
  const items = [
    ...data.checkIns.map((item) => ({ key: `check-${item.date}`, date: `${item.date}T12:00:00`, title: `${item.cigarettesSmoked} ${item.cigarettesSmoked === 1 ? "cigarette" : "cigarettes"}`, detail: "Daily check-in" })),
    ...data.cravings.map((item) => ({ key: item.id, date: item.createdAt, title: `${item.trigger} · ${item.intensity}/5`, detail: "Craving logged" })),
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  return <ul className="mt-4 divide-y divide-black/6">{items.map((item) => <li key={item.key} className="flex items-center justify-between gap-3 py-3 first:pt-0"><div><p className="text-sm font-bold">{item.title}</p><p className="mt-0.5 text-xs text-[var(--muted)]">{item.detail}</p></div><time className="shrink-0 text-xs text-[var(--muted)]">{new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(new Date(item.date))}</time></li>)}</ul>;
}
