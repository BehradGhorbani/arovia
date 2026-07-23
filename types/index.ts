export type ModuleId =
  | "smoking"
  | "nutrition"
  | "exercise"
  | "cycle"
  | "meditation"
  | "sleep"
  | "general";

export type DailyCommitment =
  | "2-min"
  | "5-min"
  | "10-min"
  | "20-plus"
  | "variable";

export interface OnboardingProfile {
  selectedModules: ModuleId[];
  primaryModule: ModuleId;
  branchAnswer?: string;
  dailyCommitment?: DailyCommitment;
  completed: boolean;
  completedAt?: string;
}

export interface PrototypeSession {
  firstName?: string;
  email: string;
  authenticated: boolean;
}

export type NormalGoal = Exclude<ModuleId, "general">;
export type GoalSelection = NormalGoal | "unsure";

export interface OnboardingAnswers {
  skipped: boolean;
  goals: GoalSelection[];
  priority?: ModuleId;
  unsureFallback?: ModuleId;
  branchAnswer?: string;
  dailyCommitment?: DailyCommitment;
}

export type SmokingProgramGoal = "quit" | "reduce";

export interface SmokingProgram {
  id: string;
  goal: SmokingProgramGoal;
  startDate: string;
  targetDate: string;
  cigarettesPerDay: number;
  targetCigarettesPerDay: number;
  packSize: number;
  packPrice: number;
  currency: "USD" | "EUR" | "GBP";
  reasons: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SmokingCheckIn {
  date: string;
  cigarettesSmoked: number;
  note?: string;
  createdAt: string;
}

export type CravingIntensity = 1 | 2 | 3 | 4 | 5;

export interface SmokingCravingLog {
  id: string;
  createdAt: string;
  intensity: CravingIntensity;
  trigger: string;
  response?: string;
}

export interface SmokingProgramData {
  program: SmokingProgram;
  checkIns: SmokingCheckIn[];
  cravings: SmokingCravingLog[];
}
