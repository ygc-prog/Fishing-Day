import type { BestTimeRange } from "../../types/score"
import { formatHour } from "../../utils/format";
import styles from "./BestTime.module.css"

type BestTimeProps = {
  range: BestTimeRange; 
};

const LOW_SCORE = 40; // これ未満はお勧めしない

export default function BestTime({range}: BestTimeProps) {
  // おすすめできるほどの点数かどうか
  const isLow = range.averageScore < LOW_SCORE;

  return (
    <div className={styles.wrapper}>
      <p className={styles.label}>
        {isLow ? "比較的ましな時間帯" : "おすすめ時間帯"}
      </p>
      <p className={isLow ? styles.timeLow : styles.time}>
        {formatHour(range.startHour)} 〜 {formatHour(range.endHour)}
      </p>
      <p className={styles.reason}>
        {range.reasons.length > 0 
          ? range.reasons.join("・") // join ()の中の文字を挟んで配列を一つの文字列に
          : "この日の中では点数が高い時間帯です"}
      </p>
    </div>
  )
}

