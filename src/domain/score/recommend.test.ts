import { describe, it, expect } from "vitest";
import { fishProfiles } from "../../data/fishProfiles";
import type { Maybe } from "../../types/common";
import type { HourlyScore, SafetyLevel } from "../../types/score";
import { findBestTimeRange } from "./recommend";

const weights = fishProfiles[0].weights;

// 24時間分の結果を作る（時ごとの総合点と安全度を、関数で決める）
const makeScores = (
  total: (hour: number) => Maybe<number>,
  level: (hour: number) => SafetyLevel = () => "safe",
): HourlyScore[] =>
  Array.from({ length: 24 }, (_, hour) => ({
    time: `2026-12-08T${String(hour).padStart(2, "0")}:00`,
    result: {
      total: total(hour),
      factors: [],
      coverage: 100,
      warnings: [],
      safetyLevel: level(hour),
    },
  }));

describe("findBestTimeRange", () => {
  it("平均点がいちばん高い連続3時間を選ぶ", () => {
    const scores = makeScores((h) => (h >= 10 && h <= 12 ? 80 : 50));
    expect(findBestTimeRange(scores, weights, 0)).toMatchObject({
      startHour: 10,
      endHour: 13,
      averageScore: 80,
    });
  });

  it("fromHour より前に始まる帯は選ばない", () => {
    const scores = makeScores((h) => (h >= 5 && h <= 7 ? 90 : 50));
    const best = findBestTimeRange(scores, weights, 14);
    expect(best?.startHour).toBeGreaterThanOrEqual(14);
  });

  it("ちょうど fromHour から始まる帯は選べる", () => {
    const scores = makeScores((h) => (h >= 14 && h <= 16 ? 90 : 50));
    expect(findBestTimeRange(scores, weights, 14)?.startHour).toBe(14);
  });

  it("判定不可（null）の時間を含む帯は選ばない", () => {
    // 10・11時が高得点だが、12時は null → 10〜12時の帯は使えず、9〜11時になる
    const scores = makeScores((h) => (h === 12 ? null : h === 10 || h === 11 ? 90 : 50));
    expect(findBestTimeRange(scores, weights, 0)?.startHour).toBe(9);
  });

  it("danger の時間を含む帯は選ばない", () => {
    // 10〜12時は高得点だが、11時は danger
    const scores = makeScores(
      (h) => (h >= 10 && h <= 12 ? 95 : 50),
      (h) => (h === 11 ? "danger" : "safe"),
    );
    const best = findBestTimeRange(scores, weights, 0);
    expect(best).not.toBeNull();
    // 選ばれた帯に、11時は入っていない
    expect(11 >= best!.endHour || 11 < best!.startHour).toBe(true);
  });

  it("同じ点数なら、早い時間を選ぶ", () => {
    const scores = makeScores(() => 50);
    expect(findBestTimeRange(scores, weights, 0)).toMatchObject({ startHour: 0, endHour: 3 });
  });

  it("使える帯がなければ null（全部判定不可 / 残り時間が足りない）", () => {
    expect(findBestTimeRange(makeScores(() => null), weights, 0)).toBeNull();
    expect(findBestTimeRange(makeScores(() => 80), weights, 22)).toBeNull();
  });
});
