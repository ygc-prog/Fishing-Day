// ======== テスト用の入力を作る道具 ========

import { fishProfiles } from "../../data/fishProfiles";
import { fishingSpots } from "../../data/spots";
import type { HourlyMarine, HourlyWeather } from "../../types/condition";
import type { ScoreInput } from "../../types/score";

export const TIME = "2026-12-08T12:00";

// 穏やかな天気（上書きしたい項目だけ渡す）
export const makeWeather = (override: Partial<HourlyWeather> = {}): HourlyWeather => ({
  time: TIME,
  temperature: 15,
  apparentTemperature: 14,
  windSpeed: 2,
  windGust: 3,
  windDirection: 0,
  precipitationProbability: 0,
  precipitation: 0,
  weatherCode: 0,
  ...override, // 渡された項目で上書き
});

// 穏やかな海
export const makeMarine = (override: Partial<HourlyMarine> = {}): HourlyMarine => ({
  time: TIME,
  waveHeight: 0.3,
  wavePeriod: 6,
  waveDirection: 90,
  seaSurfaceTemperature: 18,
  ...override,
});

// 穏やかな日の入力
export const makeInput = (override: Partial<ScoreInput> = {}): ScoreInput => ({
  weather: makeWeather(),
  marine: makeMarine(),
  tide: null,
  astro: { sunrise: null, sunset: null, moonAge: null, tideName: null },
  spot: fishingSpots[0],
  species: fishProfiles[0],
  time: TIME,
  ...override,
});
