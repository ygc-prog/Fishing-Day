// ======== Open-Meteo Marine APIの返事の型 ========

import type { Maybe } from "../../types/common";

export type OpenMeteoMarineResponse = {
  // 返ってくるのは計算に使った地点 (指定した場所とずれている可能性大)
  latitude: number;
  longitude: number;

  // 1時間ごと
  hourly: {
    time: string[];
    wave_height: Maybe<number>[]; // 波の高さ m
    wave_period: Maybe<number>[]; // 波の周期 秒
    wave_direction: Maybe<number>[]; // 波が来る方角
    sea_surface_temperature: Maybe<number>[]; // 海面水温 ℃
  };
};