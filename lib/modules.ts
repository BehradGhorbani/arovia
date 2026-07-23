import type { ModuleId } from "@/types";

export type IconName =
  | "cigarette-off"
  | "sprout"
  | "activity"
  | "orbit"
  | "flower"
  | "moon"
  | "sparkles";

export interface ModuleDefinition {
  id: ModuleId;
  label: string;
  shortGoal: string;
  description: string;
  icon: IconName;
  accent: string;
  soft: string;
  ink: string;
  pattern: string;
  branchQuestion: string;
  branchAnswers: { value: string; label: string }[];
}

export const MODULES: readonly ModuleDefinition[] = [
  {
    id: "smoking", label: "Quit Smoking", shortGoal: "Quit or reduce smoking",
    description: "A supportive space for changing smoking habits at your pace.",
    icon: "cigarette-off", accent: "#d97728", soft: "#fff2df", ink: "#6c3416", pattern: "sunrise",
    branchQuestion: "Where are you in your smoking journey?",
    branchAnswers: ["I smoke daily", "I smoke some days", "I recently quit", "I’m preparing to quit"].map((label, i) => ({ value: `smoking-${i}`, label })),
  },
  {
    id: "nutrition", label: "Nutrition", shortGoal: "Eat better",
    description: "Make room for balanced, practical food habits.",
    icon: "sprout", accent: "#4f7f52", soft: "#eaf4e8", ink: "#294b2f", pattern: "leaves",
    branchQuestion: "What would help you most?",
    branchAnswers: ["More balanced meals", "Manage my weight", "Plan meals", "Build healthier food habits"].map((label, i) => ({ value: `nutrition-${i}`, label })),
  },
  {
    id: "exercise", label: "Exercise", shortGoal: "Move more",
    description: "Build a movement rhythm that feels right for you.",
    icon: "activity", accent: "#3977c5", soft: "#e9f2ff", ink: "#244c7c", pattern: "motion",
    branchQuestion: "What kind of movement support do you need?",
    branchAnswers: ["Start gently", "Build consistency", "Improve fitness", "Get stronger"].map((label, i) => ({ value: `exercise-${i}`, label })),
  },
  {
    id: "cycle", label: "Period Tracker", shortGoal: "Track my cycle",
    description: "A private place to understand your cycle over time.",
    icon: "orbit", accent: "#99536f", soft: "#faeaf0", ink: "#612d43", pattern: "orbits",
    branchQuestion: "What would you mainly like to track?",
    branchAnswers: ["Period dates", "Symptoms and mood", "Cycle predictions", "Just exploring"].map((label, i) => ({ value: `cycle-${i}`, label })),
  },
  {
    id: "meditation", label: "Meditation", shortGoal: "Feel calmer",
    description: "Create a little more calm, focus, and breathing room.",
    icon: "flower", accent: "#7864be", soft: "#f0ecff", ink: "#463681", pattern: "concentric",
    branchQuestion: "What would you like more of?",
    branchAnswers: ["Less stress", "Better sleep", "Better focus", "A daily calm habit"].map((label, i) => ({ value: `meditation-${i}`, label })),
  },
  {
    id: "sleep", label: "Sleep", shortGoal: "Sleep better",
    description: "Shape gentler routines for more restorative nights.",
    icon: "moon", accent: "#4f5d9d", soft: "#e9ebfa", ink: "#303865", pattern: "moons",
    branchQuestion: "What would help you most?",
    branchAnswers: ["Falling asleep", "Staying asleep", "A regular schedule", "Feeling more rested"].map((label, i) => ({ value: `sleep-${i}`, label })),
  },
  {
    id: "general", label: "General Wellness", shortGoal: "Build healthy rhythms",
    description: "Bring the small parts of everyday wellbeing together.",
    icon: "sparkles", accent: "#168576", soft: "#e5f5f1", ink: "#14564e", pattern: "balance",
    branchQuestion: "Where would a small change help most?",
    branchAnswers: ["Daily routine", "Energy", "Stress", "Sleep", "I’m not sure"].map((label, i) => ({ value: `general-${i}`, label })),
  },
] as const;

export const MODULE_MAP = Object.fromEntries(MODULES.map((module) => [module.id, module])) as Record<ModuleId, ModuleDefinition>;
export const NORMAL_MODULES = MODULES.filter((module) => module.id !== "general");

export const getModule = (id: ModuleId) => MODULE_MAP[id] ?? MODULE_MAP.general;
