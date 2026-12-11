// ======== お気に入りの一覧(押すと釣り場が切り替わる) ========

import type { FishingSpot } from "../../types/spot";
import styles from "./FavoriteList.module.css"


type FavoriteListProps = {
  spots: FishingSpot[]; // お気に入りの釣り場
  selectedId?: string; // 今表示している釣り場のID トップページでは渡さない
  currentSpot?: FishingSpot; // 今表示している釣り場
  variant?: "list" | "center";
  onSelect: (id: string) => void;
};


export default function FavoriteList({spots, selectedId, currentSpot, variant, onSelect}: FavoriteListProps) {

  // 選択中の釣り場がお気に入りじゃない場合、先頭にその釣り場を表示
  const extraSpot =
    currentSpot !== undefined && !spots.some((spot) => spot.id === currentSpot.id)
      ? currentSpot
      : null;
  
  // 一件もない場合
  if(spots.length === 0 && extraSpot === null){
    return <p className={styles.empty}>☆を押すと登録できます</p>
  }

  return (
    <div className={styles.list} data-variant={variant} role="group" aria-label="お気に入りの釣り場">
      {/* お気に入り登録していない選択中の釣り場 */}
      {extraSpot && (
        <button
          type="button"
          className={styles.button}
          aria-pressed={true}
          onClick={() => onSelect(extraSpot.id)}
        >
          {extraSpot.name}
        </button>
      )}

      {/* お気に入りリスト */}
      {spots.map((spot) => (
        <button
          key={spot.id}
          type="button"
          className={styles.button}
          aria-pressed={spot.id === selectedId}
          onClick={() => onSelect(spot.id)}
        >
          <span className={styles.star} aria-hidden="true">★ </span>
          {spot.name}
        </button>
      ))}

      {/* お気に入りがまだない時は、登録の案内も出す */}
      {spots.length === 0 && <p className={styles.empty}>☆を押すと登録できます</p>}

    </div>
  )
}
