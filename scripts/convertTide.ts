// ======== 気象庁の潮位表（テキスト）をJSONに変換する ========

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { TideDay, TideDayEvent, TideYearData } from "../src/types/tide.ts";

type Station = { code: string; name: string };

// 変換する地点と年
const STATION: Station[] = [
  { code: "QN", name: "横須賀" },
  { code: "CS", name: "銚子漁港" },
  { code: "Z1", name: "油壺" },
  { code: "TK", name: "東京" },
  { code: "HM", name: "本牧" },
  { code: "YK", name: "京浜港" },
  { code: "D8", name: "湘南港" },
  { code: "OD", name: "小田原" },
  { code: "KZ", name: "木更津" },
  { code: "QL", name: "千葉" },
  { code: "TT", name: "館山" },
  { code: "ZF", name: "勝浦" },
];
const YEARS = [2026, 2027];

const INPUT_DIR = "tide-raw"; // 変換まえのファイルがあるフォルダ
const OUTPUT_DIR = "src/data/tide"; // 変換後のJSONを出力するフォルダ
const LINE_LENGTH = 136; // 1日分の1行の文字数

// 空白で埋められた文字を整数にする。数値でなければ止める
function toInt(text: string): number {
  const value = Number(text);
  if (text.trim() === "" || !Number.isInteger(value)) {
    throw new Error(`数値ではありません："${text}"`);
  }
  return value;
}

// 数値を二桁の文字に
function pad(value: number): string {
  return String(value).padStart(2, "0");
}

// 時間ごとの潮位 先頭から三文字✖︎24個
function parseHourly(line: string): number[] {
  return Array.from({ length: 24 }, (_, hour) =>
    toInt(line.slice(hour * 3, hour * 3 + 3)),
  );
}

// 満潮か干潮（時刻4文字 + 潮位3文字 が4組）
function parseEvents(
  line: string, // 一行
  start: number, // 読み始めるいち
  type: TideDayEvent["type"], // 満潮か干潮
): TideDayEvent[] {
  return Array.from({ length: 4 }, (_, index) => {
    const from = start + index * 7;
    return {
      time: line.slice(from, from + 4),
      level: line.slice(from + 4, from + 7),
    };
  })
    .filter(({ time }) => time !== "9999") // 9999はデータなし
    .map(({ time, level }) => ({
      type,
      time: `${pad(toInt(time.slice(0, 2)))}:${pad(toInt(time.slice(2, 4)))}`,
      levelCm: toInt(level),
    }));
}

// 1行を読んで、日付・地点記号・1日分のデータにする
function parseLine(line: string): { date: string; code: string; day: TideDay } {
  if (line.length !== LINE_LENGTH) {
    throw new Error(`一行の長さが違います：${line.length}文字`);
  }

  const year = 2000 + toInt(line.slice(72, 74));
  const month = toInt(line.slice(74, 76));
  const date = toInt(line.slice(76, 78));

  // 満潮、干潮をまとめる
  const events = [
    ...parseEvents(line, 80, "high"),
    ...parseEvents(line, 108, "low"),
  ].sort((a, b) => a.time.localeCompare(b.time)); // 時刻順に

  return {
    date: `${year}-${pad(month)}-${pad(date)}`,
    code: line.slice(78, 80), // 地点コード
    day: { hourly: parseHourly(line), events },
  };
}

// 1地点・1年分のテキストを変換する
function convert(station: Station, year: number): TideYearData {
  const path = `${INPUT_DIR}/${year}-${station.code}.txt`;

  const lines = readFileSync(path, "utf-8")
    .split(/\r?\n/) // 改行で区切る
    .filter((line) => line !== ""); // 空の行を除く

  const days: Record<string, TideDay> = {};
  for (const line of lines) {
    const { date, code, day } = parseLine(line);
    // 違う年や地点のファイルがあったらエラー
    if (code !== station.code || !date.startsWith(`${year}-`)) {
      throw new Error(`${path}に違うデータがあります：${code}${date}`);
    }
    days[date] = day;
  }

  // その年の日数
  const expected =
    (Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) / 86_400_000;
  // daysの要素の数(日数)
  const actual = Object.keys(days).length;
  // 日数が合っているか
  if (actual !== expected) {
    throw new Error(`${path}の日数が違います：${actual}日`);
  }

  return {
    stationCode: station.code,
    stationName: station.name,
    year,
    days,
  };
}

// 出力用フォルダ作成
mkdirSync(OUTPUT_DIR, { recursive: true });

for (const station of STATION) {
  for (const year of YEARS) {
    const data = convert(station, year);
    const output = `${OUTPUT_DIR}/${station.code}-${year}.json`;
    writeFileSync(output, JSON.stringify(data));
    console.log(`作成：${output}(${station.name})`);
  }
}
