import { describe, it, expect } from "vitest";
import { fishProfiles } from "../../data/fishProfiles";
import type { FishProfile } from "../../types/fish";
import type { FactorKey } from "../../types/score";
import { calculateFishingScore } from "./calculateFishingScore";
import { makeInput, makeWeather } from "./testUtils";

// 風と波だけを評価する魚（ほかの重みは0）。計算を暗算できる
const makeSpecies = (wind: number, wave: number): FishProfile => {
  const weights: Record<FactorKey, number> = {
    wind, wave, tide: 0, waterTemp: 0, weather: 0, timeOfDay: 0, moon: 0,
  };
  return { ...fishProfiles[0], weights };
};

describe("calculateFishingScore", () => {
  it("風も波も良ければ100点で、使えたデータは100%", () => {
    const result = calculateFishingScore(makeInput({ species: makeSpecies(50, 50) }));
    expect(result.total).toBe(100);
    expect(result.coverage).toBe(100);
  });

  it("重みをかけた平均になる（風76点×50 と 波100点×50 → 88点）", () => {
    // 風速5m/s → 100 - (5-3)*12 = 76
    const result = calculateFishingScore(
      makeInput({ species: makeSpecies(50, 50), weather: makeWeather({ windSpeed: 5 }) }),
    );
    expect(result.total).toBe(88);
  });

  it("データがない項目は0点ではなく、計算から外す", () => {
    // 波のデータなし → 風だけで100点。0点扱いなら70点になるはず
    const result = calculateFishingScore(
      makeInput({ species: makeSpecies(70, 30), marine: null }),
    );
    expect(result.total).toBe(100);
    expect(result.coverage).toBe(70);
  });

  it("使えたデータが60%未満なら判定不可（null）", () => {
    const result = calculateFishingScore(
      makeInput({ species: makeSpecies(50, 50), marine: null }),
    );
    expect(result.coverage).toBe(50);
    expect(result.total).toBeNull();
  });

  it("雷雨など danger のときは、ほかが満点でも30点まで", () => {
    const result = calculateFishingScore(
      makeInput({ species: makeSpecies(50, 50), weather: makeWeather({ weatherCode: 95 }) }),
    );
    expect(result.safetyLevel).toBe("danger");
    expect(result.total).toBe(30);
  });

  it("caution のときは60点まで。注意の文章も結果に入る", () => {
    const result = calculateFishingScore(
      makeInput({ species: makeSpecies(50, 50), weather: makeWeather({ precipitation: 10 }) }),
    );
    expect(result.safetyLevel).toBe("caution");
    expect(result.total).toBe(60);
    expect(result.warnings).toHaveLength(1);
  });
});
