// ======== 時間をそれぞれの表示形式に合わせる ========

import type { Maybe } from "../types/common";

// "2026-11-01" を "11月1日" の形に
export function formatDate(date: string): string{
  const [, month, day] = date.split("-");
  return `${Number(month)}月${Number(day)}日`;
}

// "2026-11-01T06:00" を "06:00"の形に
export function formatTime(time: string): string{
  return time.slice(11, 16);
}

// 18 を "18:00"の形に
export function formatHour(hour: number): string{
  return `${hour}:00`;
}

// 181 を "3時間01分" の形に
export function formatDuration(totalMinutes: number): string{
  const hours = Math.floor( totalMinutes / 60); // 切り捨て
  const minutes = totalMinutes % 60;

  return hours > 0 ? `${hours}時間${minutes}分` : `${minutes}分`;
}

// "2026-11-29T14:51" から 14 (時だけ)を取り出す
export function getHour(time: string): number {
  return Number(time.slice(11, 13));
}

export const UNAVAILABLE_TEXT = "データ取得不可";

// 数値に単位をつける、null なら取得不可
export function formatValue(
  value: Maybe<number>,
  unit: string,
  text: string,
): string{
  if(value === null) return UNAVAILABLE_TEXT;
  return `${text}${value}${unit}`;
}

// 数値を小数一桁の文字にする 表用
export function formatNumber(value: Maybe<number>): Maybe<string>{
  if(value === null)return null;
  return String(Math.round(value * 10) / 10);
}

// 数値を step の単位で四捨五入する（step=1 で整数、step=10 で 20・30 のような10単位、step=0.1 で小数1桁）
export function roundTo(value: number, step: number): number{
  if(step >= 1) return Math.round(value / step) * step;
  // 0.1 などをそのまま掛けると 0.30000000000000004 のような誤差が出るので、整数(10)で割る
  const factor = Math.round(1 / step);
  return Math.round(value * factor) / factor;
}

// 数値を step の単位で四捨五入した文字にする 表用
export function formatRounded(value: Maybe<number>, step: number): Maybe<string>{
  if(value === null)return null;
  return String(roundTo(value, step));
}

// 数値を符号付きの文字にする
export function formatSigned(value: Maybe<number>): Maybe<string>{
  const text = formatNumber(value);
  if(text === null) return null;
  return value !== null && value > 0 ? `+${text}` : text;
}

// 日本時間 11月29日14時30分45秒 を2026-11-29T14:30 の形に
export function toJapanTime(date: Date): string{
  return date
    .toLocaleString("sv-SE", {timeZone: "Asia/Tokyo"}) //2026-11-29 14:30:00
    .replace(" ", "T")
    .slice(0, 16);
}