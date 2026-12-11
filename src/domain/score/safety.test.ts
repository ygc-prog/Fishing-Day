import { describe, it, expect } from "vitest";
import { fishingSpots } from "../../data/spots";
import type { SpotType } from "../../types/spot";
import { judgeSafety } from "./safety";
import { makeInput, makeMarine, makeWeather } from "./testUtils";

// 釣り場の種類だけ変えたもの
const spotOf = (type: SpotType) => ({ ...fishingSpots[0], type });

describe("judgeSafety", () => {
  it("穏やかな日は safe で、注意なし", () => {
    expect(judgeSafety(makeInput())).toEqual({ level: "safe", warnings: [] });
  });

  it.each([
    [6.9, "safe"],
    [7, "caution"],
    [9.9, "caution"],
    [10, "danger"],
  ])("風速%sm/s は %s", (windSpeed, level) => {
    const result = judgeSafety(makeInput({ weather: makeWeather({ windSpeed }) }));
    expect(result.level).toBe(level);
  });

  it.each([95, 96, 99])("天気コード%s（雷雨）は danger", (weatherCode) => {
    const result = judgeSafety(makeInput({ weather: makeWeather({ weatherCode }) }));
    expect(result.level).toBe("danger");
  });

  it("1時間に10mmの雨は caution", () => {
    const result = judgeSafety(makeInput({ weather: makeWeather({ precipitation: 10 }) }));
    expect(result.level).toBe("caution");
  });

  it.each([
    ["rock", 0.8, "caution"],
    ["rock", 1.5, "danger"],
    ["port", 1.4, "safe"],
    ["port", 1.5, "caution"],
    ["port", 2.5, "danger"],
  ] as const)("%s の波高%sm は %s", (type, waveHeight, level) => {
    const result = judgeSafety(
      makeInput({ spot: spotOf(type), marine: makeMarine({ waveHeight }) }),
    );
    expect(result.level).toBe(level);
  });

  it("caution のあとに danger が重なると danger で、注意は2件", () => {
    const result = judgeSafety(
      makeInput({ weather: makeWeather({ windSpeed: 8, weatherCode: 95 }) }),
    );
    expect(result.level).toBe("danger");
    expect(result.warnings).toHaveLength(2);
  });

  it("danger のあとに caution が重なっても danger のまま", () => {
    const result = judgeSafety(
      makeInput({ weather: makeWeather({ windSpeed: 12, precipitation: 12 }) }),
    );
    expect(result.level).toBe("danger");
  });

  it("データがなくても落ちずに safe を返す", () => {
    expect(judgeSafety(makeInput({ weather: null, marine: null })).level).toBe("safe");
  });
});