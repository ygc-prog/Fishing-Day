import { type Maybe } from "./common";
import type { HourlyMarine, HourlyWeather, Astro, TideData } from "./condition";
import type { FishingSpot } from "./spot";
import type { FishProfile } from "./fish";

//評価項目 風、波、潮、水温、天候、時間帯、月
export type FactorKey =
  | "wind"
  | "wave"
  | "tide"
  | "waterTemp"
  | "weather"
  | "timeOfDay"
  | "moon";

// 一つの項目の評価結果
export type FactorResult = {
  key: FactorKey;
  score: Maybe<number>; // number | null
  value: Maybe<number> // 計算に使った数値、データそのもの
  reasons: string[];
};

// スコア計算で必要な情報
export type ScoreInput = {
  weather: Maybe<HourlyWeather>; // 1時間分の天気
  marine: Maybe<HourlyMarine>; // 1時間分の海の状態
  tide: Maybe<TideData>; // 潮の情報（潮位の変化量を調べるので1日分）
  astro: Astro; // 日の出・日の入り・月齢・潮回り
  spot: FishingSpot; // 対象の釣り場
  species: FishProfile; // 狙う魚の情報
  time: string; // 評価する日時
};

// 安全度
export type SafetyLevel = "safe" | "caution" | "danger";

// スコア計算の結果全体
export type ScoreResult = {
  total: Maybe<number>; // 総合点
  factors: FactorResult[]; // 項目ごとの結果の一覧
  coverage: number; // 評価に使えた重み %
  warnings: string[]; // 安全の注意の一覧
  safetyLevel: SafetyLevel; 
};

// グラフに使う1時間ごとの結果
export type HourlyScore = {
  time: string;
  result: ScoreResult; // その時刻のスコア計算の結果
};

// おすすめの時間帯
export type BestTimeRange = {
  startHour: number; // 開始の時
  endHour: number; // 終了の時
  averageScore: number; // その時間帯の平均点
  reasons: string[]; // おすすめする理由一覧
};
