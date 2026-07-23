import { Activity, CigaretteOff, Flower2, MoonStar, Orbit, Sparkles, Sprout } from "lucide-react";
import type { IconName } from "@/lib/modules";

const icons = { "cigarette-off": CigaretteOff, sprout: Sprout, activity: Activity, orbit: Orbit, flower: Flower2, moon: MoonStar, sparkles: Sparkles };

export function ModuleIcon({ name, size = 22, className = "" }: { name: IconName; size?: number; className?: string }) {
  const Icon = icons[name];
  return <Icon size={size} className={className} strokeWidth={1.8} aria-hidden="true" />;
}
