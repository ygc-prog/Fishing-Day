import type { Maybe } from "../../types/common";
import type { TideEvent, TideLevel } from "../../types/condition";

// 文字列の時間をミリ秒の数値に
const toMs = (time: string): number => new Date(time).getTime();

// ある時刻の潮位(中途半端な時間も表す)
export function getLevelAt(hourly: TideLevel[], time: string): Maybe<number> {
  // ある時刻（ミリ秒）
  const target = toMs(time);
  // ある時刻以降で最初のデータの番号
  const nextIndex = hourly.findIndex((item) => toMs(item.time) >= target);
  // 見つからない場合null
  if (nextIndex === -1) return null;
  // 次の要素
  const next = hourly[nextIndex];
  if (toMs(next.time) === target) return next.levelCm;
  if (nextIndex === 0) return null;
  // 前の要素
  const prev = hourly[nextIndex - 1];
  // 前後の要素の時間のどこか(0-1)
  const ratio =
    (target - toMs(prev.time)) / (toMs(next.time) - toMs(prev.time));

  // ある時刻の潮位(前後の要素から割合で計算)
  return Math.round(prev.levelCm + (next.levelCm - prev.levelCm) * ratio);
}

// ある時刻より後の最初の満潮か干潮を探す
export function findNextEvent(
  events: TideEvent[],
  time: string,
): Maybe<TideEvent> {
  return events.find((event) => toMs(event.time) > toMs(time)) ?? null;
}

// 次の満潮、艦長までの「時間(分)」を計算するための関数(ミリ秒)
export function getMinutesBetween(from: string, to: string): number {
  // (あとの時間 - 前の時間) / 1分(ミリ秒)
  return Math.round((toMs(to) - toMs(from)) / 60000);
}

export type TideDirection = "上げ潮 ↑" | "下げ潮 ↓";

// 次が満潮か干潮かで 上げか下げかを判定
export function getTideDirection(
  events: TideEvent[],
  time: string,
): Maybe<TideDirection> {
  const nextEvent = findNextEvent(events, time);
  if (nextEvent !== null) {
    return nextEvent.type === "high" ? "上げ潮 ↑" : "下げ潮 ↓";
  }

  const lastEvent = events.at(-1); // 最後の要素 at()指定した番号の要素-で後ろから
  if (lastEvent === undefined) return null;

  return lastEvent.type === "high" ? "下げ潮 ↓" : "上げ潮 ↑";
}
