// ======== 潮位データ（JSON）の型 ========

// 満潮、干潮 1回分
export type TideDayEvent = {
  type: "high" | "low";
  time: string; // "15:00"の形
  levelCm: number;
};

// 一日分の潮位データ
export type TideDay = {
  hourly: number[];
  events: TideDayEvent[];
};

// その地点の一年分のデータ
export type TideYearData = {
  stationCode: string;
  stationName: string;
  year: number;
  days: Record<string, TideDay>; // "2026-10-15" : TideDay
}