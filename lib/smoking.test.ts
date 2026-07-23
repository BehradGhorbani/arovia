import { describe, expect, it } from "vitest";
import type { SmokingProgram, SmokingProgramData } from "@/types";
import { calculateSmokingProgress, daysBetween, getDailyTarget, upsertCheckIn } from "./smoking";

const program: SmokingProgram = {
  id: "program-1",
  goal: "quit",
  startDate: "2026-07-01",
  targetDate: "2026-07-11",
  cigarettesPerDay: 10,
  targetCigarettesPerDay: 0,
  packSize: 20,
  packPrice: 12,
  currency: "USD",
  reasons: ["Health"],
  createdAt: "2026-07-01T00:00:00.000Z",
  updatedAt: "2026-07-01T00:00:00.000Z",
};

describe("quit smoking plan calculations", () => {
  it("calculates calendar days without timezone drift", () => {
    expect(daysBetween("2026-07-01", "2026-07-11")).toBe(10);
  });

  it("reduces a target linearly and reaches zero", () => {
    expect(getDailyTarget(program, "2026-07-01")).toBe(10);
    expect(getDailyTarget(program, "2026-07-06")).toBe(5);
    expect(getDailyTarget(program, "2026-07-11")).toBe(0);
  });

  it("uses only logged check-ins for avoided cigarettes and savings", () => {
    const data: SmokingProgramData = {
      program,
      cravings: [],
      checkIns: [
        { date: "2026-07-02", cigarettesSmoked: 8, createdAt: "2026-07-02T20:00:00.000Z" },
        { date: "2026-07-03", cigarettesSmoked: 5, createdAt: "2026-07-03T20:00:00.000Z" },
      ],
    };
    const result = calculateSmokingProgress(data, "2026-07-06");
    expect(result.cigarettesAvoided).toBe(7);
    expect(result.moneySaved).toBeCloseTo(4.2);
    expect(result.progressPercent).toBe(50);
  });

  it("replaces an existing daily check-in", () => {
    const original = [{ date: "2026-07-02", cigarettesSmoked: 8, createdAt: "first" }];
    const result = upsertCheckIn(original, { date: "2026-07-02", cigarettesSmoked: 6, createdAt: "second" });
    expect(result).toHaveLength(1);
    expect(result[0].cigarettesSmoked).toBe(6);
  });
});
