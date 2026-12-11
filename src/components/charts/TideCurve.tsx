// ============ 潮位の線グラフ ==============

import { getLevelAt } from "../../domain/tide/tideStatus";
import type { TideLevel } from "../../types/condition";
import styles from "./TideCurve.module.css";

type TideCurveProps = {
  hourly: TideLevel[];
  now: string; // 現在時刻
  label: string; // 画面読み上げ用
};

const PADDING_Y = 10; // 上下の余白 高さ100

// 線グラフ
export default function TideCurve({ hourly, now, label }: TideCurveProps) {
  // 今日の０時
  const dayStart = new Date(`${now.slice(0, 10)}T00:00`).getTime();
  // 潮位のy軸の位置 一番上が0, 一番下が100  一番下のポイント - 潮位の割合 * 余白を除いた縦幅
  const toY = (level: number): number =>
    100 - PADDING_Y - ((level - minLevel) / range) * (100 - PADDING_Y * 2);
  // 時間のx軸の位置 左端が「0時ちょうど」になる(分も反映)
  const toX = (time: string): number =>
    (new Date(time).getTime() - dayStart) / 3600000;
  // 0-24時の範囲だけ使う
  const points = hourly.filter(
    (item) => toX(item.time) >= 0 && toX(item.time) <= 24,
  );
  // 潮位
  const levels = points.map((item) => item.levelCm);
  // 最小潮位
  const minLevel = Math.min(...levels); // Math.min()配列の中の最小値を返す
  // 潮位の上下幅
  const range = Math.max(...levels) - minLevel || 1; // * 0になるのを防ぐ

  // 線グラフのパス
  const path = points
    .map((item, index) => {
      // SVG<path>線を書く Move to 描き初めの場所へ, Line to 今の位置からこの位置まで線を引く
      const command = index === 0 ? "M" : "L";
      return `${command} ${toX(item.time)} ${toY(item.levelCm).toFixed(1)}`; // toFixed ()の少数の桁数の文字に
    })
    .join(" "); // 一つの文字列に

  // 現在時刻の潮位
  const nowLevels = getLevelAt(hourly, now);

  return (
    <div className={styles.wrapper}>
      {/* 線グラフ(横24,縦100) */}
      <svg
        className={styles.chart}
        viewBox="0 0 24 100"
        preserveAspectRatio="none" // 縦横の比率を保たず、枠いっぱいに伸ばす
        role="img"
        aria-label={label}
      >
        <path className={styles.curve} d={path} />
      </svg>

      {/* 現在時刻の潮位を点で表す */}
      {nowLevels !== null && ( // 0でも表示されるように nowLevels && じゃだめ
        <span
          className={styles.dot}
          style={{
            left: `${(toX(now) / 24) * 100}%`,
            top: `${toY(nowLevels)}%`,
          }}
        />
      )}
    </div>
  );
}
