// ======== Open-Meteoから入手したデータをアプリの型に変換する ========

import type { Astro, HourlyWeather } from "../../types/condition";
import type { OpenMeteoWeatherResponse } from "./openMeteoWeatherTypes";

// 変換後のデータの型
export type WeatherData = {
  date: string;
  weather: HourlyWeather[];
  sun: Pick<Astro, "sunrise" | "sunset">;
};

// 項目ごとの配列を時間ごとの配列に
function toHourlyWeather(hourly: OpenMeteoWeatherResponse["hourly"]): HourlyWeather[]{
  return hourly.time.map((time, index) => ({
    time,
    temperature: hourly.temperature_2m[index] ?? null,
    apparentTemperature: hourly.apparent_temperature[index] ?? null,
    windSpeed: hourly.wind_speed_10m[index] ?? null,
    windGust:hourly.wind_gusts_10m[index] ?? null,
    windDirection: hourly.wind_direction_10m[index] ?? null,
    precipitationProbability: hourly.precipitation_probability[index] ?? null,
    precipitation: hourly.precipitation[index] ?? null,
    weatherCode: hourly.weather_code[index] ?? null,
  }));
}

// APIの返事全体を変換
export function convertOpenMeteoWeather(response: OpenMeteoWeatherResponse): WeatherData{
  const {hourly, daily} = response;

  return {
    date: daily.time[0], // 1日分だけ取得したから先頭が今日
    weather: toHourlyWeather(hourly),
    sun: {
      sunrise: daily.sunrise[0] ?? null,
      sunset: daily.sunset[0] ?? null,
    }
  }
}