// ======== 点数からランクを決定 ========

export type ScoreLevel = "great" | "good" | "fair" | "poor" | "bad";

export type ScoreRank = {
  min: number;         // この点数以上で
  level: ScoreLevel;   // ランクの名前を変える css用
  label: string;       //画面に表示するコメント
};

// 一番低いランク
const LOWEST_RANK: ScoreRank = { min: 0, level: "bad", label: "今日は厳しいぞ" };

// 点数の高い順に並べる
const SCORE_RANKS: ScoreRank[] = [
  { min: 80, level: "great", label: "最高！釣りに行く価値あり" },
  { min: 60, level: "good", label: "良好" },
  { min: 40, level: "fair", label: "まあまあ" },
  { min: 20, level: "poor", label: "あんまりおすすめしない" },
  LOWEST_RANK
];

// 点数を渡して該当するランクを返す
export function getScoreRank(score: number): ScoreRank {
  return SCORE_RANKS.find((rank) => score >= rank.min) ?? LOWEST_RANK
}
