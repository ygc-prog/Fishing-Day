// ======== Open-Meteoから海のデータを取得する ========

import type { FishingSpot } from "../../types/spot";
import type { OpenMeteoMarineResponse } from "./openMeteoMarineTypes";

const ENDPOINT = "https://marine-api.open-meteo.com/v1/marine";

// 欲しい項目 時間ごと
const HOURLY_VARIABLES = [
  "wave_height",
  "wave_period",
  "wave_direction",
  "sea_surface_temperature",
];

// 緯度、経度のみのタイプ
type Location = Pick<FishingSpot, "latitude" | "longitude">;

// 取得先のurlを作る
function buildUrl({ latitude, longitude }: Location): string {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    hourly: HOURLY_VARIABLES.join(","),
    timezone: "Asia/Tokyo",
    forecast_days: "1", // 1日分だけ
  });

  return `${ENDPOINT}?${params}`;
}

// 今日の海のデータを取得
export async function fetchOpenMeteoMarine(
  location: Location,
  signal?: AbortSignal,
): Promise<OpenMeteoMarineResponse> {
  const response = await fetch(buildUrl(location), { signal }); // 第二引数オプション 今回は中止の合図

  if (!response.ok) {
    // reason 返ってくるエラーのプロパティ
    const body: { reason?: string } | null = await response
      .json()
      .catch(() => null);
    throw new Error(
      `海洋データの取得に失敗しました（${response.status}）${body?.reason ?? ""}`,
    );
  }

  const data: OpenMeteoMarineResponse = await response.json();
  return data;
}
