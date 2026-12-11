// ======== 失敗した時のメッセージと再試行ボタン ========

import Card from "./Card";
import styles from "./ErrorMessage.module.css"

type ErrorMessageProps = {
  message: string;
  onRetry: () => void;
};


export default function ErrorMessage({message, onRetry}: ErrorMessageProps) {
  return (
    <Card>
      <div className={styles.wrapper} role="alert">
        <p>{message}</p>
        <button type="button" className={styles.button} onClick={onRetry}>
          再試行
        </button>
      </div>
    </Card>
  )
}
