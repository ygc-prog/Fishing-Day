import { getScoreRank } from "../../domain/score/rank";
import type { Maybe } from "../../types/common";
import type { BestTimeRange } from "../../types/score";
import { formatDate } from "../../utils/format";
import Card from "../common/Card";
import BestTime from "./BestTime";
import styles from"./ScoreHero.module.css";
import ScoreRing from "./ScoreRing";


type ScoreHeroProps = {
  date: string;
  spotName: string;
  fishName: string;
  bestTime: Maybe<BestTimeRange>
};


export default function ScoreHero({date, spotName, fishName, bestTime}: ScoreHeroProps) {
  // 平均点取り出し
  const score = bestTime?.averageScore ?? null;
  // ランクを決める関数に平均点を渡す
  const rank = score === null ? null : getScoreRank(score);

  return (
    <Card>
      <div className={styles.hero} data-level={rank?.level}>
        <p className={styles.meta}>
          {formatDate(date)} ・ {spotName} ・ {fishName}
        </p>
        <div className={styles.body}>
          <ScoreRing score={score} key={score}/>
          <div className={styles.summary}>
            <p className={styles.comment}>
              {rank?.label ?? "おすすめできる時間帯がありません"}
            </p>
            {bestTime && <BestTime range={bestTime} />}
          </div>
        </div>
        <p className={styles.note}>
          ※この点数は釣れる確率ではなく、釣り場のコンディション評価です
        </p>
      </div>
    </Card>
  )
}
