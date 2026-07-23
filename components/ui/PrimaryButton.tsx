import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export function PrimaryButton({ children, className = "", showArrow = false, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; showArrow?: boolean }) {
  return (
    <button {...props} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 font-bold text-white transition hover:bg-[var(--brand-dark)] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}>
      {children}{showArrow && <ArrowRight size={18} aria-hidden="true" />}
    </button>
  );
}
