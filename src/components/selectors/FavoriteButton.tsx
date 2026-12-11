// ======== お気に入りの登録・解除ボタン ========

import styles from "./FavoriteButton.module.css"


type FavoriteButtonProps = {
  spotName: string;
  isFavorite: boolean;
  onToggle: () => void;
};


export default function FavoriteButton({spotName, isFavorite, onToggle}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      className={styles.button}
      aria-pressed={isFavorite}
      aria-label={`${spotName}をお気に入りに登録`}
      onClick={onToggle}
    >
      <span aria-hidden="true">{isFavorite ? "★" : "☆"}</span>
    </button>
  )
}
