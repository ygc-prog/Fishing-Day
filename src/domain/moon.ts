// ======== 月齢の計算 ========

const SYNODIC_MONTH_DAYS = 29.530588853; // 新月から次の新月までの平均の日数
const DAY_MS = 24 * 60 * 60 * 1000; // 1日のミリ秒
// 基準にする新月：2000年1月6日18時14分（世界標準時）。月は0始まり
const REFERENCE_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14);

// その日の正午（日本時間）の月齢を、小数1桁で返す（新月が0、満月が約14.8）
// 平均の周期で計算するので、実際の月齢とは最大で約1日ずれる
export function getMoonAge(date: string): number {
  const noon = new Date(`${date}T12:00:00+09:00`).getTime();
  // 基準から何日経ったか
  const days = (noon - REFERENCE_NEW_MOON_MS) / DAY_MS;
  
  const age = ((days % SYNODIC_MONTH_DAYS) + SYNODIC_MONTH_DAYS) % SYNODIC_MONTH_DAYS;
  return Math.round(age * 10) / 10;
}

// 度 → ラジアン（Math.sin はラジアンで受け取る）
const toRad = (deg: number) => (deg * Math.PI) / 180;
// 角度を0〜360に収める（マイナスにも対応）
export const wrap360 = (deg: number) => ((deg % 360) + 360) % 360;

// その日の日本時間0:00における、月と太陽の角度差（0〜360度）
// 新月＝0度、満月＝180度。簡易式のため、わずかな誤差はある
export function getSunMoonAngle(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  // 日本時間0:00 = UTCの前日15:00
  const ms = Date.UTC(y, m - 1, d) - 9 * 60 * 60 * 1000;
  // ユリウス日（通し日数）→ 2000年1月1日12時からの経過（100年単位）
  const t = (ms / DAY_MS + 2440587.5 - 2451545) / 36525;

  const meanMoon = 218.3164477 + 481267.88123421 * t; // 月の平均黄経
  const elongation = 297.8501921 + 445267.1114034 * t; // 平均離角
  const sunAnomaly = 357.5291092 + 35999.0502909 * t; // 太陽の平均近点角
  const moonAnomaly = 134.9633964 + 477198.8675055 * t; // 月の平均近点角

  // 月の黄経：平均値に、大きな補正を3つだけ足す
  const moon =
    meanMoon +
    6.288774 * Math.sin(toRad(moonAnomaly)) +
    1.274027 * Math.sin(toRad(2 * elongation - moonAnomaly)) +
    0.658314 * Math.sin(toRad(2 * elongation));
  // 太陽の黄経：平均値に、補正を1つ足す
  const sun = 280.46646 + 36000.76983 * t + 1.914602 * Math.sin(toRad(sunAnomaly));

  return wrap360(moon - sun);
}