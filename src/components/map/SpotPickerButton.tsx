// ======== 「地図から地点を選ぶ」ボタン ========

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import styles from "./SpotPickerButton.module.css"

type SpotPickerButtonProps  = {
  onClick: () => void;
};


export default function SpotPickerButton({onClick}: SpotPickerButtonProps) {
  return (
    <button type="button" className={styles.button} onClick={onClick}>
      {/* 横に文字があるので、アイコンは飾り（読み上げない） */}
      <FontAwesomeIcon icon={faLocationDot} className={styles.icon} />
      <span className={styles.label}>地図から探す</span>
    </button>
  )
}
