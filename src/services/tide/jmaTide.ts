// ======== 気象庁の潮位表（同梱したJSON）を読み込む ========

import type { Maybe } from "../../types/common";
import type { TideData, TideEvent, TideLevel } from "../../types/condition";
import type { FishingSpot } from "../../types/spot";
import type { TideYearData, TideDay } from "../../types/tide";

// JSONファイルごとの「読み込む関数」の一覧
// import.meta.glob 第一引数のパターンに合うファイルをまとめて読み込むvite機能
const tideFiles = import.meta.glob<TideYearData>("../../data/tide/*.json", {
  import: "default", // jsonの中身を取り出す
});

// 日付をずらす
function shiftDate(date: string, days: number): string {
  const target = new Date(`${date}T00:00:00Z`); // その日の０時
  target.setUTCDate(target.getUTCDate() + days); 
  return target.toISOString().slice(0, 10);
}

// 一日分のデータに日付をつける
function toHourly(date: string, day: TideDay): TideLevel[]{
  return day.hourly.map((levelCm, hour) => ({
    time: `${date}T${String(hour).padStart(2, "0")}:00`,
    levelCm
  }));
}

// 1日分の満潮・干潮に、日付をつける
function toEvents(date: string, day: TideDay): TideEvent[]{
  return day.events.map((event) => ({...event, time: `${date}T${event.time}`}));
}

type LoadDay = { stationName: string; day: TideDay};

// 場所と日付から一日分のデータを取り出す
async function loadDay(code:string, date: string): Promise<Maybe<LoadDay>> {
  const load = tideFiles[`../../data/tide/${code}-${date.slice(0, 4)}.json`];
  if(load === undefined) return null;

  try {
    const data = await load();
    const day = data.days[date];
  return day === undefined ? null : {stationName:data.stationName, day};
  } catch(error) {
    console.error(error);
    return null;
  }
}


// 釣り場と日付から、その日の潮位を取り出す
// グラフのため 前日、翌日の一部のデータも取得
export async function loadTide(
  spot: FishingSpot,
  date: string  // "2026-11-25"
): Promise<Maybe<TideData>> {
  if(spot.tideStationCode === null) return null;

  const code = spot.tideStationCode;
  const previousDate = shiftDate(date, -1);
  const nextDate = shiftDate(date, 1);

  const [previous, today, next] = await Promise.all([
    loadDay(code, previousDate),
    loadDay(code, date),
    loadDay(code, nextDate)
  ]);
  if(today === null) return null;

  return{
    stationName: today.stationName,
    hourly: [
      ...(previous ? [toHourly(previousDate, previous.day)[23]] : []),
      ...toHourly(date, today.day),
      ...(next ? [toHourly(nextDate, next.day)[0]] : [])
    ],
    events: [
      ...toEvents(date, today.day),
      ...(next ? toEvents(nextDate, next.day) : [])
    ]
  }

}
