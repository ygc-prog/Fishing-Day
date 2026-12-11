// ======== 時間ごとのスコアを計算 ========

import type { DailyConditions } from "../../types/condition";
import type { FishProfile } from "../../types/fish";
import type { HourlyScore } from "../../types/score";
import type { FishingSpot } from "../../types/spot";
import { calculateFishingScore } from "./calculateFishingScore";

// [0,1,2...,23]
const HOURS = Array.from({length: 24},(_, hour) => hour);

// 1日分のデータから時間ごとのスコアを計算
export function calculateHourlyScores(
  conditions: DailyConditions, // 1日分のデータ
  spot: FishingSpot,
  species: FishProfile
): HourlyScore[]{
  return HOURS.map((hour) =>{
    // 時間 2026-11-29T06:00の形に string
    const time = `${conditions.date}T${String(hour).padStart(2, "0")}:00`;

    const result = calculateFishingScore({
      weather: conditions.weather?.find((item) => item.time === time) ?? null,
      marine: conditions.marine?.find((item) => item.time === time) ?? null,
      tide: conditions.tide,
      astro: conditions.astro,
      spot,
      species,
      time,
    });

    return{time, result};
  })
}