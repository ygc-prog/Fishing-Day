import type { FishProfile } from "../../types/fish"
import styles from "./FishSelector.module.css"

type FishSelectorProps = {
  fishList: FishProfile[];
  selectedId: string;
  onSelect: (id: string) => void ;
}


export default function FishSelector({fishList, selectedId, onSelect}: FishSelectorProps) {

  return (
    <div className={styles.list} role="group" aria-label="対象魚">
      {fishList.map((fish) => (
        <button 
          key={fish.id}
          type="button"
          className={styles.button}
          aria-pressed= {fish.id === selectedId}
          onClick={() => onSelect(fish.id)}
        >
          {fish.name}
        </button>
      ))}
    </div>
  )
}
