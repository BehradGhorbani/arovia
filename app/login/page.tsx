"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { PasswordField, TextField } from "@/components/auth/FormFields";
import { storage } from "@/lib/storage";
import { isValidEmail, isValidPassword } from "@/lib/validation";

export default function LoginPage() {
  const router = useRouter(); const [loading, setLoading] = useState(false); const [errors, setErrors] = useState<{ email?: string; password?: string }>({}); const emailRef = useRef<HTMLInputElement>(null); const passwordRef = useRef<HTMLInputElement>(null);
  function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); if (loading) return; const data = new FormData(event.currentTarget); const email = String(data.get("email") ?? "").trim(); const password = String(data.get("password") ?? ""); const next = { email: !isValidEmail(email) ? "Enter a valid email address." : undefined, password: !isValidPassword(password) ? "Use at least 8 characters." : undefined }; setErrors(next); if (next.email) { emailRef.current?.focus(); return; } if (next.password) { passwordRef.current?.focus(); return; } setLoading(true); const existing = storage.getSession(); storage.setSession({ email, firstName: existing?.email.toLowerCase() === email.toLowerCase() ? existing.firstName : undefined, authenticated: true }); router.replace(storage.getProfile(email)?.completed ? "/app" : "/onboarding"); }
  return <AuthShell eyebrow="Welcome back" title="Return to your space." description="Sign in to continue your locally saved prototype experience."><form onSubmit={submit} noValidate className="space-y-5"><TextField ref={emailRef} id="email" name="email" type="email" inputMode="email" label="Email address" autoComplete="email" error={errors.email}/><div><div className="mb-2 flex items-center justify-between"><span className="text-sm font-bold">Password</span><button type="button" onClick={() => alert("Password recovery is not connected in this prototype.")} className="text-sm font-bold text-[var(--brand)]">Forgot password?</button></div><PasswordField ref={passwordRef} id="password" name="password" label="" autoComplete="current-password" error={errors.password}/></div><button disabled={loading} className="flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 font-bold text-white disabled:opacity-60">{loading && <LoaderCircle className="animate-spin" size={19}/>} {loading ? "Signing in…" : "Sign in"}</button></form><p className="mt-7 text-center text-sm text-[var(--muted)]">New to Arovia? <Link href="/signup" className="font-bold text-[var(--brand)]">Create an account</Link></p></AuthShell>;
}
