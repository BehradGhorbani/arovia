"use client";

import { Eye, EyeOff } from "lucide-react";
import { forwardRef, useState } from "react";

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> { label: string; error?: string; }

export const TextField = forwardRef<HTMLInputElement, FieldProps>(function TextField({ label, error, id, className = "", ...props }, ref) {
  return <div><label htmlFor={id} className="mb-2 block text-sm font-bold">{label}</label><input ref={ref} id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={`min-h-13 w-full rounded-xl border bg-white px-4 text-base transition placeholder:text-[#96a09d] ${error ? "border-red-500" : "border-[var(--border)] focus:border-[var(--brand)]"} ${className}`} {...props} />{error && <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-700">{error}</p>}</div>;
});

export const PasswordField = forwardRef<HTMLInputElement, Omit<FieldProps, "type">>(function PasswordField({ label, error, id, ...props }, ref) {
  const [visible, setVisible] = useState(false);
  return <div>{label && <label htmlFor={id} className="mb-2 block text-sm font-bold">{label}</label>}<div className="relative"><input ref={ref} id={id} type={visible ? "text" : "password"} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} aria-label={label || "Password"} className={`min-h-13 w-full rounded-xl border bg-white px-4 pr-13 text-base ${error ? "border-red-500" : "border-[var(--border)] focus:border-[var(--brand)]"}`} {...props}/><button type="button" onClick={() => setVisible((v) => !v)} className="absolute inset-y-0 right-0 grid w-13 place-items-center rounded-r-xl text-[var(--muted)]" aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff size={20}/> : <Eye size={20}/>}</button></div>{error && <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-700">{error}</p>}</div>;
});
