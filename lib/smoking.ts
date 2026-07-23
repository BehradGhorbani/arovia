import type { SmokingCheckIn, SmokingProgram, SmokingProgramData } from "@/types";

const DAY_MS = 86_400_000;

export function todayKey(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateNumber(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

export function daysBetween(from: string, to: string) {
  return Math.round((dateNumber(to) - dateNumber(from)) / DAY_MS);
}

export function getDailyTarget(program: SmokingProgram, date = todayKey()) {
  if (date <= program.startDate) return program.cigarettesPerDay;
  if (date >= program.targetDate) return program.targetCigarettesPerDay;

  const totalDays = Math.max(1, daysBetween(program.startDate, program.targetDate));
  const elapsedDays = Math.max(0, daysBetween(program.startDate, date));
  const change = program.cigarettesPerDay - program.targetCigarettesPerDay;
  return Math.max(program.targetCigarettesPerDay, Math.round(program.cigarettesPerDay - (change * elapsedDays) / totalDays));
}

export function upsertCheckIn(checkIns: SmokingCheckIn[], checkIn: SmokingCheckIn) {
  return [...checkIns.filter((item) => item.date !== checkIn.date), checkIn].sort((a, b) => b.date.localeCompare(a.date));
}

export function calculateSmokingProgress(data: SmokingProgramData, date = todayKey()) {
  const { program, checkIns } = data;
  const checkedDays = checkIns.filter((item) => item.date >= program.startDate && item.date <= date);
  const cigarettesAvoided = checkedDays.reduce(
    (total, item) => total + Math.max(0, program.cigarettesPerDay - item.cigarettesSmoked),
    0,
  );
  const moneySaved = (cigarettesAvoided / program.packSize) * program.packPrice;
  const daysToTarget = daysBetween(date, program.targetDate);
  const planDays = Math.max(1, daysBetween(program.startDate, program.targetDate));
  const elapsedDays = Math.max(0, Math.min(planDays, daysBetween(program.startDate, date)));
  const progressPercent = Math.round((elapsedDays / planDays) * 100);

  return {
    cigarettesAvoided,
    moneySaved,
    daysToTarget,
    progressPercent,
    checkInCount: checkedDays.length,
    todayTarget: getDailyTarget(program, date),
  };
}

export function formatTargetDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(new Date(year, month - 1, day));
}

export function currencySymbol(currency: SmokingProgram["currency"]) {
  return currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";
}
