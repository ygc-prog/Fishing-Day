import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faCloud,
  faCloudBolt,
  faCloudRain,
  faCloudShowersHeavy,
  faCloudSun,
  faSmog,
  faSnowflake,
  faSun,
} from "@fortawesome/free-solid-svg-icons";
import { UNAVAILABLE_TEXT } from "./format";
import type { Maybe } from "../types/common";
type WeatherLabel = {
  label: string;
  short: string;
  icon: IconDefinition; // Font Awesome のアイコン
}

// 天気コード(WMO)の表示名 Open-Meteo
const WEATHER_LABELS: Partial<Record<number, WeatherLabel>> = {
  0: { label: "快晴", short: "快晴", icon: faSun },
  1: { label: "おおむね晴れ", short: "晴", icon: faCloudSun },
  2: { label: "一部曇り", short: "薄曇", icon: faCloudSun },
  3: { label: "曇り", short: "曇", icon: faCloud },
  45: { label: "霧", short: "霧", icon: faSmog },
  48: { label: "霧", short: "霧", icon: faSmog },
  51: { label: "霧雨", short: "霧雨", icon: faCloudRain },
  53: { label: "霧雨", short: "霧雨", icon: faCloudRain },
  55: { label: "霧雨", short: "霧雨", icon: faCloudRain },
  56: { label: "着氷性の霧雨", short: "霧雨", icon: faCloudRain },
  57: { label: "強い着氷性の霧雨", short: "霧雨", icon: faCloudRain },
  61: { label: "小雨", short: "小雨", icon: faCloudRain },
  63: { label: "雨", short: "雨", icon: faCloudRain },
  65: { label: "強い雨", short: "大雨", icon: faCloudShowersHeavy },
  66: { label: "着氷性の雨", short: "雨", icon: faCloudRain },
  67: { label: "強い着氷性の雨", short: "大雨", icon: faCloudShowersHeavy },
  71: { label: "小雪", short: "雪", icon: faSnowflake },
  73: { label: "雪", short: "雪", icon: faSnowflake },
  75: { label: "強い雪", short: "大雪", icon: faSnowflake },
  77: { label: "霧雪", short: "雪", icon: faSnowflake },
  80: { label: "にわか雨", short: "雨", icon: faCloudRain },
  81: { label: "にわか雨", short: "雨", icon: faCloudRain },
  82: { label: "激しいにわか雨", short: "大雨", icon: faCloudShowersHeavy },
  85: { label: "にわか雪", short: "雪", icon: faSnowflake },
  86: { label: "強いにわか雪", short: "大雪", icon: faSnowflake },
  95: { label: "雷雨", short: "雷", icon: faCloudBolt },
  96: { label: "雷雨（弱いひょう）", short: "雷", icon: faCloudBolt },
  97: { label: "激しい雷雨", short: "雷", icon: faCloudBolt },
  99: { label: "雷雨（強いひょう）", short: "雷", icon: faCloudBolt },
};

//天気コードの名前取得
export function getWeatherLabel(code: Maybe<number>): string {
  if(code === null) return UNAVAILABLE_TEXT;
  return WEATHER_LABELS[code]?.label ?? "不明";
}

// 表のセル用の短い名前
export function getWeatherShortLabel(code: number): string{
  return WEATHER_LABELS[code]?.short ?? "不明";
}

// 天気のアイコン（知らないコードや取得できない時は null）
export function getWeatherIcon(code: Maybe<number>): Maybe<IconDefinition> {
  if(code === null) return null;
  return WEATHER_LABELS[code]?.icon ?? null;
}
