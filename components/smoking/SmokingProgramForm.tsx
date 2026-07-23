"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Check, CigaretteOff, HeartHandshake, WalletCards } from "lucide-react";
import { todayKey } from "@/lib/smoking";
import type { SmokingProgram, SmokingProgramGoal } from "@/types";

const REASONS = ["Improve my health", "Protect people around me", "Save money", "Feel more in control", "Have more energy"];

function addDays(date: string, days: number) {
  const [year, month, day] = date.split("-").map(Number);
  const result = new Date(year, month - 1, day + days);
  return todayKey(result);
}

interface FormState {
  goal: SmokingProgramGoal;
  startDate: string;
  targetDate: string;
  cigarettesPerDay: string;
  targetCigarettesPerDay: string;
  packSize: string;
  packPrice: string;
  currency: SmokingProgram["currency"];
  reasons: string[];
  otherReason: string;
}

export function SmokingProgramForm({ initial, onSave, onCancel }: { initial?: SmokingProgram; onSave: (program: SmokingProgram) => void; onCancel?: () => void }) {
  const today = todayKey();
  const [step, setStep] = useState(initial ? 1 : 0);
  const [state, setState] = useState<FormState>(() => ({
    goal: initial?.goal ?? "quit",
    startDate: initial?.startDate ?? today,
    targetDate: initial?.targetDate ?? addDays(today, 14),
    cigarettesPerDay: String(initial?.cigarettesPerDay ?? 10),
    targetCigarettesPerDay: String(initial?.targetCigarettesPerDay ?? 5),
    packSize: String(initial?.packSize ?? 20),
    packPrice: String(initial?.packPrice ?? 0),
    currency: initial?.currency ?? "USD",
    reasons: initial?.reasons.filter((reason) => REASONS.includes(reason)) ?? [],
    otherReason: initial?.reasons.find((reason) => !REASONS.includes(reason)) ?? "",
  }));

  const baseline = Number(state.cigarettesPerDay);
  const reductionTarget = Number(state.targetCigarettesPerDay);
  const numberFieldsValid = baseline > 0 && Number(state.packSize) > 0 && Number(state.packPrice) >= 0;
  const targetValid = state.goal === "quit" || (reductionTarget >= 0 && reductionTarget < baseline);
  const datesValid = Boolean(state.startDate && state.targetDate && state.targetDate > state.startDate);
  const canSave = numberFieldsValid && targetValid && datesValid;
  const selectedReasons = useMemo(() => [...state.reasons, ...(state.otherReason.trim() ? [state.otherReason.trim()] : [])], [state.otherReason, state.reasons]);

  function toggleReason(reason: string) {
    setState((current) => ({ ...current, reasons: current.reasons.includes(reason) ? current.reasons.filter((item) => item !== reason) : [...current.reasons, reason] }));
  }

  function save() {
    if (!canSave) return;
    const now = new Date().toISOString();
    onSave({
      id: initial?.id ?? crypto.randomUUID(),
      goal: state.goal,
      startDate: state.startDate,
      targetDate: state.targetDate,
      cigarettesPerDay: baseline,
      targetCigarettesPerDay: state.goal === "quit" ? 0 : reductionTarget,
      packSize: Number(state.packSize),
      packPrice: Number(state.packPrice),
      currency: state.currency,
      reasons: selectedReasons,
      createdAt: initial?.createdAt ?? now,
      updatedAt: now,
    });
  }

  return (
    <section className="overflow-hidden rounded-[2rem] border border-black/6 bg-white shadow-[0_20px_60px_rgba(108,52,22,.10)]">
      <div className="border-b border-black/6 bg-[#fff9f1] px-6 py-5 sm:px-9">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.13em] text-[var(--module-ink)]">{initial ? "Edit your program" : "Build your program"}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">Step {step + 1} of 3</p>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">{[0, 1, 2].map((item) => <span key={item} className={`h-2 rounded-full transition-all ${item === step ? "w-8 bg-[var(--module-accent)]" : item < step ? "w-2 bg-[var(--module-accent)]/50" : "w-2 bg-black/10"}`} />)}</div>
        </div>
      </div>

      <div className="p-6 sm:p-9">
        {step === 0 && (
          <div>
            <span className="grid size-12 place-items-center rounded-2xl bg-[var(--module-soft)] text-[var(--module-ink)]"><CigaretteOff /></span>
            <h2 className="mt-6 text-3xl font-semibold tracking-[-.04em]">What do you want to work toward?</h2>
            <p className="mt-2 leading-7 text-[var(--muted)]">Choose the kind of plan that feels realistic now. You can adjust it later.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <GoalCard selected={state.goal === "quit"} icon={<CigaretteOff />} title="Quit completely" detail="Gradually reach zero by your target date." onClick={() => setState((current) => ({ ...current, goal: "quit" }))} />
              <GoalCard selected={state.goal === "reduce"} icon={<HeartHandshake />} title="Cut down" detail="Set a lower daily target to work toward." onClick={() => setState((current) => ({ ...current, goal: "reduce" }))} />
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <span className="grid size-12 place-items-center rounded-2xl bg-[var(--module-soft)] text-[var(--module-ink)]"><CalendarDays /></span>
            <h2 className="mt-6 text-3xl font-semibold tracking-[-.04em]">Shape your timeline</h2>
            <p className="mt-2 leading-7 text-[var(--muted)]">We’ll turn these numbers into a gentle daily target.</p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <Field label="I currently smoke" suffix="cigarettes / day"><input required min="1" max="200" type="number" value={state.cigarettesPerDay} onChange={(event) => setState((current) => ({ ...current, cigarettesPerDay: event.target.value }))} className="smoking-input pr-36" /></Field>
              {state.goal === "reduce" && <Field label="My target is" suffix="cigarettes / day"><input required min="0" max="199" type="number" value={state.targetCigarettesPerDay} onChange={(event) => setState((current) => ({ ...current, targetCigarettesPerDay: event.target.value }))} className="smoking-input pr-36" />{!targetValid && <p className="mt-2 text-sm font-semibold text-red-700">Choose a number lower than your current daily amount.</p>}</Field>}
              <Field label="Program starts"><input required type="date" value={state.startDate} onChange={(event) => setState((current) => ({ ...current, startDate: event.target.value }))} className="smoking-input" /></Field>
              <Field label={state.goal === "quit" ? "My quit date" : "Reach my target by"}><input required min={addDays(state.startDate || today, 1)} type="date" value={state.targetDate} onChange={(event) => setState((current) => ({ ...current, targetDate: event.target.value }))} className="smoking-input" />{!datesValid && <p className="mt-2 text-sm font-semibold text-red-700">Choose a date after your start date.</p>}</Field>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <span className="grid size-12 place-items-center rounded-2xl bg-[var(--module-soft)] text-[var(--module-ink)]"><WalletCards /></span>
            <h2 className="mt-6 text-3xl font-semibold tracking-[-.04em]">Make it personal</h2>
            <p className="mt-2 leading-7 text-[var(--muted)]">Price details power your savings estimate. They stay in this browser.</p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <Field label="Cigarettes in a pack"><input required min="1" max="200" type="number" value={state.packSize} onChange={(event) => setState((current) => ({ ...current, packSize: event.target.value }))} className="smoking-input" /></Field>
              <Field label="Price per pack"><div className="flex gap-2"><select aria-label="Currency" value={state.currency} onChange={(event) => setState((current) => ({ ...current, currency: event.target.value as SmokingProgram["currency"] }))} className="rounded-xl border border-[var(--border)] bg-white px-3 font-bold"><option value="USD">USD</option><option value="EUR">EUR</option><option value="GBP">GBP</option></select><input required min="0" step="0.01" type="number" value={state.packPrice} onChange={(event) => setState((current) => ({ ...current, packPrice: event.target.value }))} className="smoking-input min-w-0" /></div></Field>
            </div>
            <fieldset className="mt-7"><legend className="font-bold">What matters most to you?</legend><p className="mt-1 text-sm text-[var(--muted)]">Choose any that help you remember why you started.</p><div className="mt-4 flex flex-wrap gap-2">{REASONS.map((reason) => { const selected = state.reasons.includes(reason); return <button key={reason} type="button" aria-pressed={selected} onClick={() => toggleReason(reason)} className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-bold transition ${selected ? "border-[var(--module-accent)] bg-[var(--module-soft)] text-[var(--module-ink)]" : "border-[var(--border)] bg-white"}`}>{selected && <Check size={15} />}{reason}</button>; })}</div></fieldset>
            <Field label="Another reason (optional)" className="mt-6"><input maxLength={100} placeholder="Write it in your own words" value={state.otherReason} onChange={(event) => setState((current) => ({ ...current, otherReason: event.target.value }))} className="smoking-input" /></Field>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 border-t border-black/6 bg-[#fffdfa] px-6 py-5 sm:px-9">
        {(step > 0 || onCancel) && <button type="button" onClick={() => step > 0 ? setStep((current) => current - 1) : onCancel?.()} className="grid size-12 shrink-0 place-items-center rounded-full border border-[var(--border)] bg-white" aria-label={step > 0 ? "Previous step" : "Cancel editing"}><ArrowLeft size={19} /></button>}
        {step < 2 ? <button type="button" disabled={step === 1 && !canSave} onClick={() => setStep((current) => current + 1)} className="ml-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--module-ink)] px-6 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">Continue <ArrowRight size={18} /></button> : <button type="button" disabled={!canSave} onClick={save} className="ml-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--module-ink)] px-6 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"><Check size={18} /> {initial ? "Save changes" : "Create my program"}</button>}
      </div>
    </section>
  );
}

function GoalCard({ selected, icon, title, detail, onClick }: { selected: boolean; icon: React.ReactNode; title: string; detail: string; onClick: () => void }) {
  return <button type="button" aria-pressed={selected} onClick={onClick} className={`relative rounded-[1.4rem] border-2 p-5 text-left transition ${selected ? "border-[var(--module-accent)] bg-[var(--module-soft)]/55" : "border-[var(--border)] hover:border-[var(--module-accent)]/50"}`}><span className="grid size-10 place-items-center rounded-xl bg-white text-[var(--module-ink)]">{icon}</span><span className="mt-5 block text-lg font-bold">{title}</span><span className="mt-1 block text-sm leading-6 text-[var(--muted)]">{detail}</span>{selected && <span className="absolute right-4 top-4 grid size-6 place-items-center rounded-full bg-[var(--module-accent)] text-white"><Check size={14} /></span>}</button>;
}

function Field({ label, suffix, className = "", children }: { label: string; suffix?: string; className?: string; children: React.ReactNode }) {
  return <label className={`block ${className}`}><span className="mb-2 block text-sm font-bold">{label}</span><span className="relative block">{children}{suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[var(--muted)]">{suffix}</span>}</span></label>;
}
