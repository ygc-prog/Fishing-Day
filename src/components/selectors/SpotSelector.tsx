import { useId } from "react";
import type { FishingSpot } from "../../types/spot"
import styles from "./SpotSelector.module.css"

type SpotSelectorProps = {
  spots: FishingSpot[]; // 選択しにする釣り場一覧
  selectedId: string; // 選ばれた釣り場のID
  onSelect: (id: string) => void // 選んだIDを親に渡す
}


export default function SpotSelector({spots, selectedId, onSelect}: SpotSelectorProps) {
  // ほかと重ならないIDを作るReactのフック
  const selectId = useId();

  return (
    <div className={styles.wrapper}>
      <label htmlFor={selectId} className={styles.label}>
        釣り場
      </label>
      {/* 釣り場セレクター  <select>のvalueと一致したvalueの<option>が表示*/}
      <select 
        className={styles.select} 
        id={selectId}
        value={selectedId}
        onChange={(e) => onSelect(e.target.value)}
      >
        {spots.map((spot) => (
          <option key={spot.id} value={spot.id}>
            {spot.name}
          </option>
        ))}
      </select>
    </div>
  )
}


