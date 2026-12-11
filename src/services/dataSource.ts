// ======== データの取得元（見本 / 本物のAPI）の切り替え ========

import { mockConditions } from "../data/mockData";
import { getMoonAge } from "../domain/moon";
import { getTideName } from "../domain/tide/tideName";
import type { Maybe } from "../types/common";
import type { DailyConditions, HourlyMarine } from "../types/condition";
import type { FishingSpot } from "../types/spot";
import { toJapanTime } from "../utils/format";
import { createCacheKey, loadWithCache } from "./cache";
import { convertOpenMeteoMarine } from "./marine/convertOpenMeteoMarine";
import { fetchOpenMeteoMarine } from "./marine/openMeteoMarine";
import { loadTide } from "./tide/jmaTide";
import { convertOpenMeteoWeather, type WeatherData } from "./weather/convertOpenMeteo";
import { fetchOpenMeteoWeather } from "./weather/openMeteoWeather";

// .envのVITE_DATA_SOURCEが "api"の時は実際のデータ、それ以外はサンプルデータ
export const DATA_SOURCE: "mock" | "api" =
  import.meta.env.VITE_DATA_SOURCE === "api" ? "api" : "mock";

// 取得に失敗したデータの種類
export type FailedData = "weather" | "marine";

export type LoadedConditions = {
  conditions: DailyConditions;
  now: string;
  failed: Maybe<FailedData>; // 片方失敗した時
};

const MOCK_NOW_TIME = "14:30"; // サンプルデータ用現在時刻

// 今日のキャッシュの名前を作る
function createTodayKey(apiName: string, spot: FishingSpot): string {
  const today = toJapanTime(new Date()).slice(0, 10);
  return createCacheKey(apiName, spot.id, today);
}

// 天気データを取得 1時間以内のキャッシュがあれば通信しない
async function loadWeather(
  spot: FishingSpot,
  signal: AbortSignal, // 中止の合図
): Promise<WeatherData> {
  return loadWithCache(createTodayKey("open-meteo-weather", spot), async()=>
    convertOpenMeteoWeather(await fetchOpenMeteoWeather(spot, signal))
  );
}

// 海洋データを取得
async function loadMarine(
  spot: FishingSpot,
  signal: AbortSignal
): Promise<HourlyMarine[]> {
  return loadWithCache(createTodayKey("open-meteo-marine", spot), async () =>
    convertOpenMeteoMarine(await fetchOpenMeteoMarine(spot, signal))
  );
}

// 取得成功なら値、失敗ならnullを出す
function valueOrNull<T>(result: PromiseSettledResult<T>): Maybe<T>{
  if(result.status === "fulfilled")return result.value;

  console.error(result.reason);
  return null;
}

// データ取得
export async function loadConditions(
  spot: FishingSpot, // 取得する釣り場
  signal: AbortSignal // 中止の合図
):Promise<LoadedConditions> {
  if(DATA_SOURCE === "mock"){
    return{
      conditions: mockConditions,
      now: `${mockConditions.date}T${MOCK_NOW_TIME}`,
      failed: null
    };
  }

  // 天気と海洋データを同時に取得
  // Promise.allSettled 成功でも失敗でも、全部終わるのを待つ
  const [weatherResult, marineResult] = await Promise.allSettled([ 
    loadWeather(spot, signal),
    loadMarine(spot, signal)
  ]);

  signal.throwIfAborted(); // 中止されたらここで終わる

  // 両方失敗した場合、全体の失敗に
  if(weatherResult.status === "rejected" && marineResult.status === "rejected"){
    throw weatherResult.reason;
  }

  const weatherData = valueOrNull(weatherResult);
  const marine = valueOrNull(marineResult);
  const now = toJapanTime(new Date());
  const date = weatherData?.date ?? now.slice(0, 10);
  const tide = await loadTide(spot, date); // 同梱したJsonから読むためエラーなし

  let failed: Maybe<FailedData> = null;
  if(weatherData === null ) failed = "weather";
  if(marine === null) failed = "marine";


  return{
    conditions:{
      date,
      weather: weatherData?.weather ?? null,
      marine,
      tide,
      astro:{
        sunrise: weatherData?.sun.sunrise ?? null,
        sunset: weatherData?.sun.sunset ?? null,
        moonAge:getMoonAge(date),
        tideName: getTideName(date)
      }
    },
    now,
    failed
  }
}