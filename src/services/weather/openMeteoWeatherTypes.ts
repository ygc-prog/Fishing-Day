// ======== Open-Meteo Weather APIの返事の型 ========
// 項目名はAPIのまま

import type { Maybe } from "../../types/common";

export type OpenMeteoWeatherResponse = {
  // 1時間ごと
  hourly: {
    time: string[];
    temperature_2m: Maybe<number>[]; // 地上2mの気温
    apparent_temperature: Maybe<number>[]; // 体感温度
    wind_speed_10m: Maybe<number>[]; // 地上10mの風速
    wind_direction_10m: Maybe<number>[]; // 風向
    wind_gusts_10m: Maybe<number>[]; // 最大瞬間風速
    precipitation_probability: Maybe<number>[]; // 降水確率
    precipitation: Maybe<number>[]; // 雨量
    weather_code: Maybe<number>[]; // 天気コード
  };
  // 1日ごと
  daily: {
    time: string[];
    sunrise: Maybe<string>[];
    sunset: Maybe<string>[];
  }
}