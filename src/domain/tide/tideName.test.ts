import { describe, it, expect } from "vitest";
import { getSunMoonAngle } from "../moon";
import { getTideName } from "./tideName";

describe("getTideName", () => {
  // [日付, 期待する潮名]
  it.each([
    ["2026-12-07", "中潮"],
    ["2026-12-08", "大潮"],
    ["2026-12-12", "大潮"],
    ["2026-12-13", "中潮"],
    ["2026-12-16", "小潮"],
    ["2026-12-19", "長潮"],
    ["2026-12-20", "若潮"],
    ["2026-12-21", "中潮"],
    ["2026-12-24", "大潮"],
  ])("%s は %s", (date, expected) => {
    expect(getTideName(date)).toBe(expected);
  });
});

describe("getSunMoonAngle", () => {
  it("1年を通して、0以上360未満", () => {
    for (let day = 1; day <= 365; day++) {
      // 2026年の day 日目の日付（"2026-01-01" の形）
      const date = new Date(Date.UTC(2026, 0, day)).toISOString().slice(0, 10);
      const angle = getSunMoonAngle(date);
      expect(angle).toBeGreaterThanOrEqual(0);
      expect(angle).toBeLessThan(360);
    }
  });
});