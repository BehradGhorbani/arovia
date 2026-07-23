"use client";

import Link from "next/link";
import { LogOut, Settings2 } from "lucide-react";
import { AppLogo } from "@/components/ui/AppLogo";
import { AppShellProvider, useAppShell } from "@/components/app-shell/AppShellProvider";
import { BottomNavigation } from "@/components/app-shell/BottomNavigation";
import { ModeDropdown } from "@/components/app-shell/ModeDropdown";
import { moduleStyle } from "@/components/ui/ModuleCard";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <AppShellProvider><AppFrame>{children}</AppFrame></AppShellProvider>;
}

function AppFrame({ children }: { children: React.ReactNode }) {
  const { active, activeDefinition, switchModule, logout } = useAppShell();
  return (
    <div
      style={{ ...moduleStyle(activeDefinition), backgroundColor: `color-mix(in srgb, ${activeDefinition.soft} 44%, #f7f5ef)` }}
      className="app-atmosphere min-h-dvh pb-24 transition-colors sm:pb-28"
    >
      <header className="sticky top-0 z-30 border-b border-black/6 bg-white/84 backdrop-blur-xl">
        <div className="container flex min-h-20 items-center justify-between gap-3">
          <AppLogo href="/app" />
          <div className="hidden w-[19rem] md:block"><ModeDropdown active={active} onChange={switchModule} /></div>
          <div className="flex items-center gap-1">
            <Link href="/onboarding" className="grid size-11 place-items-center rounded-full hover:bg-[var(--module-soft)]" aria-label="Edit personalization"><Settings2 size={20} /></Link>
            <button onClick={logout} className="grid size-11 place-items-center rounded-full hover:bg-[var(--module-soft)]" aria-label="Log out"><LogOut size={20} /></button>
          </div>
        </div>
        <div className="container pb-3 md:hidden"><ModeDropdown active={active} onChange={switchModule} /></div>
      </header>
      <main className="container py-7 sm:py-10">{children}</main>
      <BottomNavigation />
    </div>
  );
}
