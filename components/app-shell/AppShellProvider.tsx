"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ModuleDefinition } from "@/lib/modules";
import { getModule } from "@/lib/modules";
import { storage } from "@/lib/storage";
import type { ModuleId, OnboardingProfile, PrototypeSession } from "@/types";

interface AppShellValue {
  session: PrototypeSession;
  profile: OnboardingProfile;
  active: ModuleId;
  activeDefinition: ModuleDefinition;
  firstName: string;
  switchModule: (id: ModuleId) => void;
  logout: () => void;
}

const AppShellContext = createContext<AppShellValue | null>(null);

export function AppShellProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [session, setSession] = useState<PrototypeSession | null>(null);
  const [profile, setProfile] = useState<OnboardingProfile | null>(null);
  const [active, setActive] = useState<ModuleId>("general");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const nextSession = storage.getSession();
    if (!nextSession?.authenticated) {
      router.replace("/login");
      return;
    }
    const nextProfile = storage.getProfile(nextSession.email);
    if (!nextProfile?.completed) {
      router.replace("/onboarding");
      return;
    }
    setSession(nextSession);
    setProfile(nextProfile);
    setActive(storage.getActiveModule(nextSession.email) ?? nextProfile.primaryModule);
    setReady(true);
  }, [router]);

  const value = useMemo<AppShellValue | null>(() => {
    if (!session || !profile) return null;
    return {
      session,
      profile,
      active,
      activeDefinition: getModule(active),
      firstName: session.firstName?.trim() || session.email.split("@")[0],
      switchModule: (id) => {
        setActive(id);
        storage.setActiveModule(session.email, id);
      },
      logout: () => {
        storage.clearSession();
        router.replace("/");
      },
    };
  }, [active, profile, router, session]);

  if (!ready || !value) {
    return <main className="grid min-h-screen place-items-center"><span className="size-8 animate-spin rounded-full border-2 border-[var(--brand)] border-t-transparent" aria-label="Loading home" /></main>;
  }

  return <AppShellContext.Provider value={value}>{children}</AppShellContext.Provider>;
}

export function useAppShell() {
  const value = useContext(AppShellContext);
  if (!value) throw new Error("useAppShell must be used inside AppShellProvider");
  return value;
}
