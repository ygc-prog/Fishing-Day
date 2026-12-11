import type { Maybe } from "./common";

// 堤防、漁港、磯、砂浜
export type SpotType = "breakwater" | "port" | "rock" | "beach";

// 釣り場の情報
export type FishingSpot = {
  id: string;
  name: string;
  prefecture: string;
  latitude: number; // 緯度
  longitude: number; // 経度
  type: SpotType;
  tideStationCode: Maybe<string>; // 潮位表の地点コード strig | null
};
