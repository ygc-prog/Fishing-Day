// ======== 1日分の天気のまとめ(時間ごとのデータから計算) ========

import type { Maybe } from "../../types/common"
import type { HourlyWeather } from "../../types/condition";

export type DaySummary = {
  weatherCode: Maybe<number>;
  minTemperature: Maybe<number>;
  maxTemperature: Maybe<number>;
  avgPrecipitationProbability: Maybe<number>; // 降水確率の1日の平均
  avgPrecipitation: Maybe<number>; // 1時間あたりの雨量の1日の平均
}

// データから取得できた数値だけ取り出す
const collect = (
  weather: HourlyWeather[],
  pick: (item: HourlyWeather) => Maybe<number>,
): number[] =>
  weather.map(pick).filter((value): value is number => value !== null);

// 配列から最大値を求める
const maxOf = (values: number[]): Maybe<number> =>
  values.length === 0 ? null : Math.max(...values);
// 配列から最小値を求める
const minOf = (values: number[]): Maybe<number> =>
  values.length === 0 ? null : Math.min(...values);
// 配列の平均値（丸めるのは表示する時）
const averageOf = (values: number[]): Maybe<number> =>
  values.length === 0
    ? null
    : values.reduce((total, value) => total + value, 0) / values.length;


// 時間ごとの天気からその日のデータ？に
export function summarizeDay(weather: HourlyWeather[]): DaySummary {
  return{
    weatherCode: maxOf(collect(weather, (item) => item.weatherCode)),
    minTemperature: minOf(collect(weather, (item) => item.temperature)),
    maxTemperature: maxOf(collect(weather, (item) => item.temperature)),
    avgPrecipitationProbability: averageOf(collect(weather, (item) => item.precipitationProbability)),
    avgPrecipitation: averageOf(collect(weather, (item) => item.precipitation)),
  };
}
