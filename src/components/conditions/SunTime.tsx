// ======== 日の出・日の入りの時刻 ========

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun } from "@fortawesome/free-solid-svg-icons";
import type { Maybe } from "../../types/common"
import { formatTime } from "../../utils/format";
import styles from "./SunTime.module.css"

type SunTimeProps ={
  sunrise: Maybe<string>;
  sunset: Maybe<string>;
}

// 太陽のアイコン（読み上げでは「日の出から日の入り」と伝える）
const sunIcon = <FontAwesomeIcon icon={faSun} className={styles.icon} aria-label="日の出から日の入り" />;

export default function SunTime({sunrise, sunset}: SunTimeProps) {
  if(sunrise === null || sunset === null) {
    return <p className={`${styles.sun} ${styles.unavailable}`}>{sunIcon} データ取得不可</p>
  }
  return (
    <p className={styles.sun}>
      {sunIcon}{" "}
      {formatTime(sunrise)}〜{formatTime(sunset)}
    </p>
  )
}
