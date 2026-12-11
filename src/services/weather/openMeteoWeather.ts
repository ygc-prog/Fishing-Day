// ======== Open-Meteoから天気を取得する ========

import type { FishingSpot } from "../../types/spot";
import type { OpenMeteoWeatherResponse } from "./openMeteoWeatherTypes";

const ENDPOINT = "https://api.open-meteo.com/v1/forecast";

// 欲しい項目 時間ごと
const HOURLY_VARIABLES = [
  "temperature_2m",
  "apparent_temperature",
  "wind_speed_10m",
  "wind_direction_10m",
  "wind_gusts_10m",
  "precipitation_probability",
  "precipitation",
  "weather_code",
];

// 欲しい項目  1日ごと
const DAILY_VARIABLES = ["sunrise", "sunset"];

// 緯度、経度のみのタイプ
type Location = Pick<FishingSpot, "latitude" | "longitude">;


// 取得先のurlを作る
function buildUrl({ latitude, longitude }: Location): string {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    hourly: HOURLY_VARIABLES.join(","),
    daily: DAILY_VARIABLES.join(","),
    timezone: "Asia/Tokyo",
    wind_speed_unit: "ms", // デフォルトが km/h だから m/s に
    forecast_days: "1", // 1日分だけ
  });

  return `${ENDPOINT}?${params}`;
}

// 今日の天気を取得
export async function fetchOpenMeteoWeather(
  location: Location,
  signal?: AbortSignal,
): Promise<OpenMeteoWeatherResponse> {
  const response = await fetch(buildUrl(location), { signal }); // 第二引数オプション 今回は中止の合図

  if (!response.ok) {
    // reason 返ってくるエラーのプロパティ
    const body: { reason?: string } | null = await response
      .json()
      .catch(() => null);
    throw new Error(
      `天気データの取得に失敗しました（${response.status}）${body?.reason ?? ""}`,
    );
  }

  const data: OpenMeteoWeatherResponse = await response.json();
  return data;
}
