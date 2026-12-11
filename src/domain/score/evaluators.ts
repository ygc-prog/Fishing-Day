// ======== 項目ごとの計算 ========

import type { FactorKey, FactorResult, ScoreInput } from "../../types/score";

// ========================= 各項目の評価計算 =======================================

// データがなかった場合の結果
const unavailable = (key: FactorKey): FactorResult => ({
  key,
  score: null,
  value: null,
  reasons: ["データ取得不可"],
});

// 点数が0-100の整数になるように
const toScore = (value: number): number =>
  Math.round(Math.min(100, Math.max(0, value)));



// ----------- wind  風速の評価点(3m/sまで100,超過1m/sごとに-12点)-------------
export function evaluateWind({weather}: ScoreInput): FactorResult {
  const speed = weather?.windSpeed ?? null;
  if(speed === null)return unavailable("wind");

  return {
    key: "wind",
    score: toScore(100 - Math.max(0, speed - 3) * 12),
    value: speed,
    reasons: [`風速${speed}m/s`]
  }
}


// ----------- wave  波高の評価点(0.5mまで100,超過1mごとに-50点)-------------
export function evaluateWave({marine}: ScoreInput): FactorResult {
  const height = marine?.waveHeight ?? null;
  if(height === null)return unavailable("wave");

  return{
    key: "wave",
    score: toScore(100 - Math.max(0, height - 0.5) * 50),
    value: height,
    reasons: [`波高${height}m`]
  }
}

// ----------- tide  潮の評価点(最低30点、一時間に30cm変化が最高点として変化が大きいほど高得点)----------------

export function evaluateTide({tide, time}: ScoreInput): FactorResult {
  if(tide === null)return unavailable("tide");

  // 時間ごとの潮位の配列のなかで評価する時刻が何番目かを表すindex
  const index = tide.hourly.findIndex((item) => item.time === time); // findIndexで見つからない場合は-1になる
  if(index < 1)return unavailable("tide"); // -1,0の時は取得不可

  // 潮の変化量(評価する時刻の潮位 - 一つ前の時間の潮位)
  const change = tide.hourly[index].levelCm - tide.hourly[index-1].levelCm;

  return {
    key: "tide",
    score: toScore(30 + (Math.abs(change) / 30) * 70),
    value: change,
    reasons:[`1時間の潮位の変化${change}cm`]
  }
}

// ----------- waterTemp  水温の評価点(水温と魚の適水温を比較)-------------
export function evaluateWaterTemp({
  marine,
  species,
}: ScoreInput): FactorResult {
  const temp = marine?.seaSurfaceTemperature ?? null;
  // データが取得できなかった場合
  if (temp === null) return unavailable("waterTemp");

  const [bestMin, bestMax] = species.waterTempRange.best; // 魚の適水温
  const [limitMin, limitMax] = species.waterTempRange.limit; // 魚の限界水温

  // スコア計算
  let score = 100;
  if (temp < bestMin) {
    score = ((temp - limitMin) / (bestMin - limitMin)) * 100;
  } else if (temp > bestMax) {
    score = ((limitMax - temp) / (limitMax - bestMax)) * 100;
  }

  return {
    key: "waterTemp",
    score: toScore(score),
    value:temp,
    reasons: [`水温${temp}°C`],
  };
}

// ----------- weather  降水確率(1%上がるごとに0.7点下がる)---------------
export function evaluateWeather({weather}: ScoreInput): FactorResult {
  const probability = weather?.precipitationProbability ?? null;
  if(probability === null)return unavailable("weather");

  return {
    key: "weather",
    score: toScore(100 - probability * 0.7),
    value:probability,
    reasons:[`降水確率${probability}%`]
  }
}

// ------------ timeOfDay  時間帯が魚に適しているか-------------------

// 一時間のミリ秒表記
const ONE_HOUR_MS = 60 * 60 * 1000;

export function evaluateTimeOfDay({astro, species, time}: ScoreInput): FactorResult {
  if(astro.sunrise === null || astro.sunset === null){
    return unavailable("timeOfDay");
  }

  const now = new Date(time).getTime(); // 評価する時刻
  const sunrise = new Date(astro.sunrise).getTime();
  const sunset = new Date(astro.sunset).getTime();

  // まずめ(日の出、日没の前後一時間)
  const isMazume = 
    Math.abs(now - sunrise) <= ONE_HOUR_MS || Math.abs(now - sunset) <= ONE_HOUR_MS;
  // 夜
  const isNight = now < sunrise || now > sunset;

  const scores = {
    mazume: isMazume ? 100 : 50, 
    night: isNight ? 100 : 40,
    any: isMazume ? 90 : 70 //時間の影響が少ない魚の場合 まずめをちょっと高く
  }

  return {
    key: "timeOfDay",
    score: scores[species.preferredTime],
    value:null,
    reasons: [isMazume ? "まずめ" : isNight ? "夜" : "日中"]
  };
}

// ------------ moon 月齢(満月、新月に近いほど高い 最低60)--------------
const MOON_CYCLE_DAYS = 29.5 // 月の満ち欠けの周期

export function evaluateMoon ({astro}: ScoreInput): FactorResult {
  const age = astro.moonAge;
  if(age === null) return unavailable("moon");

  // 新月、満月で1, 半月0
  const moonShape = Math.abs(Math.cos((2 * Math.PI * age) / MOON_CYCLE_DAYS))

  return {
    key: "moon",
    score: toScore(60+ moonShape * 40),
    value:null,
    reasons: [`月齢${age}`]
  }
}

