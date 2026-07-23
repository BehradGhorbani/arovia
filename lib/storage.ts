import { BRAND } from "@/lib/brand";
import type { ModuleId, OnboardingProfile, PrototypeSession, SmokingProgramData } from "@/types";

const SESSION_KEY = `${BRAND.storagePrefix}:session:v1`;
export const normalizeEmail = (email: string) => email.trim().toLowerCase();
const profileKey = (email: string) => `${BRAND.storagePrefix}:onboarding:${normalizeEmail(email)}:v1`;
const activeKey = (email: string) => `${BRAND.storagePrefix}:last-active-module:${normalizeEmail(email)}:v1`;
const smokingProgramKey = (email: string) => `${BRAND.storagePrefix}:smoking-program:${normalizeEmail(email)}:v1`;

function read<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(window.localStorage.getItem(key) ?? "null") as T | null; } catch { return null; }
}

export const storage = {
  getSession: () => read<PrototypeSession>(SESSION_KEY),
  setSession: (session: PrototypeSession) => window.localStorage.setItem(SESSION_KEY, JSON.stringify(session)),
  clearSession: () => window.localStorage.removeItem(SESSION_KEY),
  getProfile: (email: string) => read<OnboardingProfile>(profileKey(email)),
  setProfile: (email: string, profile: OnboardingProfile) => window.localStorage.setItem(profileKey(email), JSON.stringify(profile)),
  getActiveModule: (email: string) => read<ModuleId>(activeKey(email)),
  setActiveModule: (email: string, module: ModuleId) => window.localStorage.setItem(activeKey(email), JSON.stringify(module)),
  getSmokingProgram: (email: string) => read<SmokingProgramData>(smokingProgramKey(email)),
  setSmokingProgram: (email: string, data: SmokingProgramData) => window.localStorage.setItem(smokingProgramKey(email), JSON.stringify(data)),
  clearSmokingProgram: (email: string) => window.localStorage.removeItem(smokingProgramKey(email)),
};
