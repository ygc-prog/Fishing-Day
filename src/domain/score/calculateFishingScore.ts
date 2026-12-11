// ======== 最終結果を計算 ========

import type { SafetyLevel, ScoreInput, ScoreResult } from "../../types/score";
import { evaluateMoon, evaluateTide, evaluateTimeOfDay, evaluateWaterTemp, evaluateWave, evaluateWeather, evaluateWind } from "./evaluators";
import { judgeSafety } from "./safety";

// データがあった項目の比重の合計の許容値(これ以下なら判定不可とする)
const MIN_COVERAGE = 60; 

// 採点する関数一覧
const evaluators = [
  evaluateWind,
  evaluateWave,
  evaluateTide,
  evaluateWaterTemp,
  evaluateWeather,
  evaluateTimeOfDay,
  evaluateMoon
];

// 安全の点数上限
const SAFETY_CAP: Record<SafetyLevel, number> ={safe: 100, caution: 60, danger: 30};

// 全項目の結果を合計して最終結果を出す
export function calculateFishingScore(input: ScoreInput): ScoreResult {
  //採点関数それぞれに必要な情報を渡す
  const factors = evaluators.map((evaluate) => evaluate(input));

  let weightedSum = 0; // 点数 * 比重
  let availableWeight = 0; // 採点できたデータの比重の合計
  let totalWeight = 0; // 比重の合計 100

  // 項目ごとの点数の合計 (比重をかけて)
  for(const factor of factors){
    // 比重のデータを取得
    const weight = input.species.weights[factor.key];
    // 比重を足していく
    totalWeight += weight
    // スコアがなければ次の要素へ
    if(factor.score === null)continue;
    // スコアがある場合
    weightedSum += factor.score * weight; // 比重をかけたスコアを足していく
    availableWeight += weight; // データがあった比重を足していく
  }

  // 使えた比重の割合
  const coverage = Math.round((availableWeight / totalWeight) * 100);
  // 許容値と比べて十分なデータが取れたか判断、許容値0にした時用に0は省く
  const canJudge = availableWeight > 0 && coverage >= MIN_COVERAGE;

  const safety = judgeSafety(input);
  const rawTotal = canJudge ? Math.round(weightedSum / availableWeight) : null;

  return {
    total: rawTotal === null ? null : Math.min(rawTotal, SAFETY_CAP[safety.level]),
    factors,
    coverage,
    warnings: safety.warnings,
    safetyLevel: safety.level
  }
}