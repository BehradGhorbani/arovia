import { describe, expect, it } from "vitest";
import { resolvePrimaryModule } from "./onboarding";

describe("resolvePrimaryModule", () => {
  it("uses general when skipped", () => expect(resolvePrimaryModule({ skipped: true, goals: [] })).toBe("general"));
  it("uses one selected module", () => expect(resolvePrimaryModule({ goals: ["nutrition"] })).toBe("nutrition"));
  it("uses explicit priority for multiple goals", () => expect(resolvePrimaryModule({ goals: ["sleep", "exercise"], priority: "exercise" })).toBe("exercise"));
  it("maps an unsure fallback", () => expect(resolvePrimaryModule({ goals: ["unsure"], unsureFallback: "sleep" })).toBe("sleep"));
  it("safely handles invalid state", () => expect(resolvePrimaryModule({ goals: ["sleep", "exercise"], priority: "cycle" })).toBe("general"));
  it("ignores branch answers", () => expect(resolvePrimaryModule({ goals: ["meditation"], branchAnswer: "sleep-0" })).toBe("meditation"));
});
