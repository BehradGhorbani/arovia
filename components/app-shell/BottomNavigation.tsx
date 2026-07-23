"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Layers3, Target, UserRound } from "lucide-react";

const items = [
  { label: "Home", href: "/app", icon: Home },
  { label: "Modules", href: "/app/modules", icon: Layers3 },
  { label: "Goals", href: "/app/goals", icon: Target },
  { label: "Profile", href: "/app/profile", icon: UserRound },
] as const;

export function BottomNavigation() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 px-2 pb-[max(.5rem,env(safe-area-inset-bottom))] sm:px-4 sm:pb-4" aria-label="App menu">
      <div className="mx-auto grid max-w-[560px] grid-cols-4 rounded-[1.45rem] border border-black/8 bg-white/94 p-1.5 shadow-[0_14px_45px_rgba(25,49,43,.19)] backdrop-blur-xl">
        {items.map((item) => {
          const Icon = item.icon;
          const selected = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={selected ? "page" : undefined}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-[1rem] px-1 text-[.68rem] font-bold transition sm:flex-row sm:gap-2 sm:text-xs ${selected ? "bg-[var(--module-soft)] text-[var(--module-ink)]" : "text-[var(--muted)] hover:bg-[var(--surface-muted)]"}`}
            >
              <Icon size={20} strokeWidth={selected ? 2.4 : 1.8} aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
