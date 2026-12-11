// ======== 安全の判定 ========

import type { SafetyLevel, ScoreInput } from "../../types/score";
import type { SpotType } from "../../types/spot";

type SafetyResult = {level: SafetyLevel; warnings: string[]};

// 安全度ランク
const LEVEL_RANK: Record<SafetyLevel, number> = {safe: 0, caution: 1, danger: 2};

// 釣り場の種類ごとの波高(m)のしきい値
const WAVE_LIMITS: Record<SpotType, { caution: number; danger: number }> = {
  rock: { caution: 0.8, danger: 1.5 },
  beach: { caution: 1.0, danger: 2.0 },
  breakwater: { caution: 1.0, danger: 2.0 },
  port: { caution: 1.5, danger: 2.5 },
};

const THUNDER_CODES = [95, 96, 99]; // 雷雨の天気コード


export function judgeSafety({weather, marine, spot}: ScoreInput): SafetyResult {
  const warnings: string[] = [];
  let level: SafetyLevel = "safe";
  // 警告文をたす
  const raise = (next: SafetyLevel, message: string) => {
    if(LEVEL_RANK[next] > LEVEL_RANK[level]) level = next;
    warnings.push(message);
  };

  // 風速
  const speed = weather?.windSpeed ?? null;
  if(speed !== null && speed >=10)raise("danger", `風が非常に強い（${speed}m/s）`);
  else if (speed !== null && speed >= 7)raise("caution", `風が強い（${speed}m/s）`);

  // 雷雨
  const code = weather?.weatherCode ?? null;
  if(code !== null && THUNDER_CODES.includes(code)) raise("danger", "雷雨");
  
  // 大雨
  const rain = weather?.precipitation ?? null;
  if(rain !== null && rain >= 10)raise("caution", `大雨(${rain}mm/h)`);

  // 波
  const wave = marine?.waveHeight ?? null;
  const limit = WAVE_LIMITS[spot.type];

  if(wave !== null && wave >= limit.danger)raise("danger", `波が高い（${wave}m）`);
  else if(wave !== null && wave >= limit.caution)raise("caution", `波に注意(${wave}m)`);

  return {level, warnings};
}