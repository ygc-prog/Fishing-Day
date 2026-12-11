// ======== 地図から地点を選ぶダイアログ ========

import type { FishingSpot } from "../../types/spot";
import SpotMap from "./SpotMap";
import styles from "./SpotPickerDialog.module.css"

type SpotPickerDialogProps = {
  open: boolean; // 開いているかどうか
  spots: FishingSpot[];
  onSelect: (id: string) => void; // ピンが押された時
  onClose: () => void; // 閉じた時
};


export default function SpotPickerDialog({open, spots, onSelect, onClose}: SpotPickerDialogProps) {
  // 閉じている間は作らない
  if(!open) return null;

  return (
    <dialog
      className={styles.dialog}
      // 画面に付いた時にモーダルで開く（useEffectより先に動くので、地図の大きさが0にならない）
      ref={(dialog) => {
        if(dialog && !dialog.open)dialog.showModal();
      }}
      onClose={onClose} // escでも可
      // dialog自体（暗いとこ）を押したら閉じる
      onClick={(e) => {
        if(e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.body}>
        <div className={styles.header}>
          <h2 className={styles.title}>地図から選ぶ</h2>
          <button type="button" className={styles.close} onClick={onClose}>
            閉じる
          </button>
        </div>
        <SpotMap spots={spots} onSelect={onSelect} />
      </div>
    </dialog>
  );
}
