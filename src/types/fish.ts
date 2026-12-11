import type { FactorKey } from "./score";

//まずめ、夜、指定なし
export type PreferredTime = "mazume" | "night" | "any";

// 水温
export type TemperatureRange = {
  best: [min: number, max: number]; //良い水温
  limit: [min: number, max: number]; //許容水温
};

// 魚の情報
export type FishProfile = {
  id: string;
  name: string;
  //Record<キー(プロパティ？)の型、値の型>
  weights: Record<FactorKey, number>; //評価項目ごとの重み(合計100)
  // {
  //   wind: number
  //   wave: number
  //   :
  // }
  waterTempRange: TemperatureRange;
  preferredTime: PreferredTime;
};
