import type { ModuleId, NormalGoal, OnboardingAnswers } from "@/types";

const VALID_MODULES: ModuleId[] = ["smoking", "nutrition", "exercise", "cycle", "meditation", "sleep", "general"];
const VALID_NORMAL_GOALS: NormalGoal[] = ["smoking", "nutrition", "exercise", "cycle", "meditation", "sleep"];
const isModule = (value: unknown): value is ModuleId => VALID_MODULES.includes(value as ModuleId);
const isNormalGoal = (value: unknown): value is NormalGoal => VALID_NORMAL_GOALS.includes(value as NormalGoal);

export function resolvePrimaryModule(answers: Partial<OnboardingAnswers>): ModuleId {
  if (answers.skipped) return "general";
  const goals = answers.goals ?? [];
  if (goals.includes("unsure")) {
    return isModule(answers.unsureFallback) ? answers.unsureFallback : "general";
  }
  const normal = goals.filter(isNormalGoal);
  if (normal.length === 1) return normal[0];
  if (normal.length > 1 && isNormalGoal(answers.priority) && normal.includes(answers.priority)) return answers.priority;
  return "general";
}

export const COMMITMENTS = [
  { value: "2-min", label: "2 minutes" },
  { value: "5-min", label: "5 minutes" },
  { value: "10-min", label: "10 minutes" },
  { value: "20-plus", label: "20+ minutes" },
  { value: "variable", label: "It depends on the day" },
] as const;

export const commitmentLabel = (value?: string) => COMMITMENTS.find((item) => item.value === value)?.label;
