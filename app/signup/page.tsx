"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { PasswordField, TextField } from "@/components/auth/FormFields";
import { storage } from "@/lib/storage";
import { isValidEmail, isValidPassword } from "@/lib/validation";

type Errors = Partial<Record<"firstName" | "email" | "password" | "terms", string>>;

export default function SignupPage() {
  const router = useRouter(); const [loading, setLoading] = useState(false); const [errors, setErrors] = useState<Errors>({});
  const firstNameRef = useRef<HTMLInputElement>(null); const emailRef = useRef<HTMLInputElement>(null); const passwordRef = useRef<HTMLInputElement>(null); const termsRef = useRef<HTMLInputElement>(null);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (loading) return;
    const data = new FormData(event.currentTarget); const firstName = String(data.get("firstName") ?? "").trim(); const email = String(data.get("email") ?? "").trim(); const password = String(data.get("password") ?? ""); const terms = data.get("terms") === "on";
    const next: Errors = {}; if (!firstName) next.firstName = "Please tell us your first name."; if (!isValidEmail(email)) next.email = "Enter a valid email address."; if (!isValidPassword(password)) next.password = "Use at least 8 characters."; if (!terms) next.terms = "Please acknowledge the prototype terms and privacy note.";
    setErrors(next); const first = (next.firstName && firstNameRef) || (next.email && emailRef) || (next.password && passwordRef) || (next.terms && termsRef); if (first) { first.current?.focus(); return; }
    setLoading(true); storage.setSession({ firstName, email, authenticated: true }); router.replace("/onboarding");
  }
  return <AuthShell eyebrow="Create your account" title="Let’s find your starting point." description="A few thoughtful choices will shape your first space."><form onSubmit={submit} noValidate className="space-y-5"><TextField ref={firstNameRef} id="firstName" name="firstName" label="First name" autoComplete="given-name" error={errors.firstName}/><TextField ref={emailRef} id="email" name="email" type="email" inputMode="email" label="Email address" autoComplete="email" error={errors.email}/><PasswordField ref={passwordRef} id="password" name="password" label="Password" autoComplete="new-password" error={errors.password}/><div><label className="flex items-start gap-3 text-sm leading-6"><input ref={termsRef} type="checkbox" name="terms" className="mt-1 size-5 shrink-0 accent-[var(--brand)]" aria-invalid={!!errors.terms}/><span>I agree to the <Link href="/terms" className="font-bold underline">terms</Link> and <Link href="/privacy" className="font-bold underline">privacy note</Link> for this prototype.</span></label>{errors.terms && <p role="alert" className="mt-2 text-sm text-red-700">{errors.terms}</p>}</div><button disabled={loading} className="flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 font-bold text-white disabled:opacity-60">{loading && <LoaderCircle className="animate-spin" size={19}/>} {loading ? "Creating account…" : "Create account"}</button></form><p className="mt-7 text-center text-sm text-[var(--muted)]">Already have an account? <Link href="/login" className="font-bold text-[var(--brand)]">Sign in</Link></p></AuthShell>;
}
