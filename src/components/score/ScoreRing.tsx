
import { useCountUp } from "../../hooks/useCountUp";
import type { Maybe } from "../../types/common"
import styles from "./ScoreRing.module.css"

type ScoreRingProps = {
  score: Maybe<number>;
}

const RADIUS = 84; // 円の半径
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // 円周


export default function ScoreRing({score}: ScoreRingProps) {
  const filledLength = (CIRCUMFERENCE * (score ?? 0) / 100); // 円を点数分埋める

  // 表示する数字
  const showScore = useCountUp(score);

  return (
    <>
      <svg
        className={styles.ring}
        viewBox="0 0 200 200"
        role="img"
        aria-label={score === null ? "スコアは判定できません" : `スコア${score}点`} //表示はされない
      >
        <circle className={styles.track} cx="100" cy="100" r={RADIUS} />
        {score !== null && score > 0 && (
          <circle 
            className={styles.progress}
            cx="100"
            cy="100"
            r={RADIUS}
            strokeDasharray={`${filledLength} ${CIRCUMFERENCE}`} // {埋める長さ 円周}
            transform="rotate(-90 100 100)" // (動かす角度 動かす軸の x y)
          />
        )}
        <text className={styles.value} x="100" y="100">
          {showScore ?? "--"}
        </text>
      </svg>

    </>
  )
}
