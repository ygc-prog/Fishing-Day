import type { Maybe } from "./common";

// ある時刻の天気データ
export type HourlyWeather = {
  time: string; // データの時間
  temperature: Maybe<number>; // 気温
  apparentTemperature: Maybe<number>; //体感温度
  windSpeed: Maybe<number>; // 風速
  windGust: Maybe<number>; // 突風
  windDirection: Maybe<number>; // 風向き 北が0
  precipitationProbability: Maybe<number>; // 降水確率
  precipitation: Maybe<number> // 雨量
  weatherCode: Maybe<number>; // WMOの天気コード
};

// ある時刻の海のデータ
export type HourlyMarine = {
  time: string;
  waveHeight: Maybe<number>; // 波高
  wavePeriod: Maybe<number>; // 波の周期
  waveDirection: Maybe<number>; // 波が来る方角
  seaSurfaceTemperature: Maybe<number>; //  海面水温
};

// ある時刻の潮位
export type TideLevel = {
  time: string;
  levelCm: number; // 潮位cm
};

//満潮、干潮
export type TideEvent = {
  type: "high" | "low"; // 満潮、干潮
  time: string;
  levelCm: number;
};

// 潮の情報
export type TideData = {
  stationName: string; // 潮位表の地点名
  hourly: TideLevel[]; // 時間ごとの潮位一覧
  events: TideEvent[]; // 満潮、干潮一覧
};

export type TideName = "大潮" | "中潮" | "小潮" | "長潮" | "若潮";

// 月と太陽の情報
export type Astro = {
  sunrise: Maybe<string>; //日の出日時
  sunset: Maybe<string>; //日の入り時刻
  moonAge: Maybe<number>; // 月齢
  tideName: Maybe<TideName>;
};

// 1日分のデータ
export type DailyConditions = {
  date: string;
  weather: Maybe<HourlyWeather[]>; //時間ごとの天気一覧
  marine: Maybe<HourlyMarine[]>; // 時間ごとの海の情報一覧
  tide: Maybe<TideData>; // 潮の情報
  astro: Astro;
};
