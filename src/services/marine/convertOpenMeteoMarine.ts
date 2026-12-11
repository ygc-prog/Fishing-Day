// ======== 海のデータをアプリの型に変換する ========

import type { HourlyMarine } from "../../types/condition";
import type { OpenMeteoMarineResponse } from "./openMeteoMarineTypes";

// 項目ごとの配列を時間ごとの配列に
export function convertOpenMeteoMarine(response: OpenMeteoMarineResponse):HourlyMarine[]{
  const {hourly} = response;

  return hourly.time.map((time, index) => ({
    time,
    waveHeight: hourly.wave_height[index] ?? null,
    wavePeriod: hourly.wave_period[index] ?? null,
    waveDirection: hourly.wave_direction[index] ?? null,
    seaSurfaceTemperature: hourly.sea_surface_temperature[index] ?? null
  }));
}