import type { DailyConditions, HourlyMarine, HourlyWeather, TideLevel } from "../types/condition";

// 見本気象データ
const MOCK_DATE = "2026-11-29";

// [0,1,2 ... ,23]
// Array.from(作る配列の要素の個数、各要素を作る関数(要素(今回は(空欄)、番号)=>番号をそのまま表示)
const HOURS = Array.from({length: 24},(_, hour) => hour);

// 0時から23時の風速（m/s）
const WIND_SPEEDS = [
  3.2, 3.0, 2.8, 2.6, 2.5, 2.4, 2.2, 2.5, 3.1, 3.8, 4.5, 5.2,
  5.8, 6.1, 5.7, 4.9, 3.9, 3.0, 2.4, 2.1, 2.3, 2.6, 2.8, 3.0,
];

// HOURS 0-23 を "2026-11-29T06:00"の形に
const toTime = (hour: number): string => {
  return `${MOCK_DATE}T${String(hour).padStart(2, "0")}:00`;
};

//降水確率サンプル
// 12-15時は30%, それ以外は10%, 23時は取得不可
const getPrecipitationProbability = (hour: number): number | null => {
  if(hour === 23) return null;
  return hour >= 12 && hour <= 15 ? 30 : 10;
}

// 雨量サンプル
const getRainfall = (hour: number): number => {
  if (hour === 13) return 0.2;
  if (hour === 14) return 0.3;
  if (hour === 15) return 0.1;
  return 0;
}

// 気温サンプル
// 8-16度で14時が一番高くなる
const getTemperature = (hour: number): number => {
  return Math.round((12 + 4 * Math.cos((2 * Math.PI * (hour - 14))/ 24)) *10) /10;
}

// 気象データコンプリートサンプル
const weather: HourlyWeather[] = HOURS.map((hour) => ({
  time: toTime(hour),
  temperature: getTemperature(hour),
  apparentTemperature: Math.round((getTemperature(hour) - 2) *10) /10,
  windSpeed: WIND_SPEEDS[hour],
  windGust: Math.round(WIND_SPEEDS[hour] * 1.5 * 10) / 10,
  windDirection: hour < 12 ? 0 : 315, // 午前は北、午後は北西
  precipitationProbability: getPrecipitationProbability(hour),
  precipitation: getRainfall(hour),
  weatherCode: hour >= 12 && hour <= 15 ? 3 : 1 // 3が曇り、1がおおむね晴れ
}));

// 海洋データコンプリートサンプル
const marine: HourlyMarine[] = HOURS.map((hour) => ({
  time: toTime(hour),
  waveHeight: Math.round((0.3 + WIND_SPEEDS[hour] * 0.08) *10) /10,
  wavePeriod: 5,
  waveDirection: 180,
  seaSurfaceTemperature:17.2
}))

// 12.4時間周期の潮位、５時満潮
const tideLevels: TideLevel[] = HOURS.map((hour) => ({
  time: toTime(hour),
  levelCm: Math.round(100 + 60 * Math.cos((2 * Math.PI * (hour - 5)) / 12.4))
}))

// サンプルオールデータ
export const mockConditions: DailyConditions = {
  date: MOCK_DATE,
  weather,
  marine,
  tide: {
    stationName: "サンプル地点",
    hourly: tideLevels,
    events: [
      { type: "high", time: `${MOCK_DATE}T05:00`, levelCm: 160 },
      { type: "low", time: `${MOCK_DATE}T11:12`, levelCm: 40 },
      { type: "high", time: `${MOCK_DATE}T17:24`, levelCm: 160 },
      { type: "low", time: `${MOCK_DATE}T23:36`, levelCm: 40 },
    ]
  },
  astro: {
    sunrise: `${MOCK_DATE}T06:30`,
    sunset: `${MOCK_DATE}T16:30`,
    moonAge: 20, // 見本の値
    tideName: "中潮", // 見本の値
  }
}