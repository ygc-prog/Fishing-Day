// ======== 潮の表記、満潮、干潮までの時間 ========

import { findNextEvent, getMinutesBetween, getTideDirection } from "../../domain/tide/tideStatus";
import type { Maybe } from "../../types/common"
import type { TideData, TideName } from "../../types/condition"
import { formatDuration} from "../../utils/format";
import { TIDE_EVENT_LABELS } from "../../utils/tideLabels";
import styles from "./TideStatus.module.css"


type TideStatusProps = {
  tide: Maybe<TideData>;
  tideName: Maybe<TideName>;
  now: string;
};


export default function TideStatus({tide, tideName, now}: TideStatusProps) {
  if(tide === null){
    return <p className={styles.main}>潮汐: データ取得不可</p>
  }

  const direction = getTideDirection(tide.events, now);
  const nextEvent = findNextEvent(tide.events, now);

  return (
    <div className={styles.wrapper}>
      <p className={styles.main}>
        {tideName ?? "潮回り不明"} | {direction ?? "判定不可"}
      </p>
      <p className={styles.sub}>
        {nextEvent && 
          `次の${TIDE_EVENT_LABELS[nextEvent.type]}まで${formatDuration(getMinutesBetween(now, nextEvent.time))}`}
      </p>
    </div>
  )
}
