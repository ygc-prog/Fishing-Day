// ======== おすすめの時間帯を調べる ========

import type { Maybe } from "../../types/common";
import type { BestTimeRange, FactorKey, HourlyScore } from "../../types/score";

const WINDOW_HOURS = 3; // おすすめ時間の長さ
const GOOD_FACTOR_SCORE = 75; // 理由にする項目の最低点
const MAX_REASONS = 2; // 理由の個数

// 理由の表示 オブジェクト
const REASON_LABELS: Record<FactorKey, string> = {
  wind: "風が弱め",
  wave: "波が低め",
  tide: "潮がよく動く",
  waterTemp: "水温が合っている",
  weather: "雨の心配が少ない",
  timeOfDay: "魚に合う時間帯",
  moon: "月の条件が良い",
};


// 受け取った結果から平均値が高い二つの「項目」を探し、それに該当するテキストを取り出す。
// 引数：おすすめ時間帯の結果、比重のデータ
function createReasons(
  range: HourlyScore[],
  weights: Record<FactorKey, number>
): string[] {
  // オブジェクトを配列に
  const keys = Object.keys(REASON_LABELS) as FactorKey[];

  return keys.map((key) => {
    // rangeの配列から「一つの項目のscore」の配列に
    const scores = range.map((item) => 
      item.result.factors.find((factor) => factor.key === key)?.score ?? null);
    // 全てのデータがあるなら平均値を出す
    const average = scores.every((score) => score !== null)
      ? scores.reduce((sum, score) => sum + score, 0) / scores.length // reduce sumとscoreの合計、0の部分はsumの初期値
      : 0;
    return {key, average}
  })
  .filter((item) => item.average >= GOOD_FACTOR_SCORE) // 平均値が75点以上のもの
  .sort((a,b) => b.average * weights[b.key] - a.average * weights[a.key]) // 平均値に比重をかけて大きい順に
  .slice(0, MAX_REASONS) // 理由の個数だけ取り出す(今回は二つ) 第二引数は含まない
  .map((item) => REASON_LABELS[item.key]); //二つに該当するテキストを取り出す
}

// おすすめの時間帯を返す
export function findBestTimeRange(
  hourlyScores: HourlyScore[],
  weights: Record<FactorKey, number>,
  fromHour: number // これより後の時間をおすすめする
): Maybe<BestTimeRange> {
  // おすすめの時間帯
  let best: Maybe<BestTimeRange> = null;

  for(let start = fromHour; start <= hourlyScores.length - WINDOW_HOURS; start++){
    // おすすめ時間帯の長さに切り取る
    const range = hourlyScores.slice(start, start + WINDOW_HOURS);
    // 総合点の配列に
    const totals = range.map((item) => item.result.total);
    // 一つでもnullがあれば次へ
    if(!totals.every((total) => total !== null)) continue;
    // 危険な時間があればおすすめしない
    if(range.some((item) => item.result.safetyLevel === "danger"))continue;
    // おすすめ時間帯の要素の平均スコアを計算
    const averageScore = Math.round(
      totals.reduce((sum, total) => sum + total, 0) / WINDOW_HOURS 
    );

    if(best === null || averageScore > best.averageScore){
      best = {
        startHour: start,
        endHour: start + WINDOW_HOURS,
        averageScore,
        reasons: createReasons(range, weights)
      };
    }
  }

  return best;
}