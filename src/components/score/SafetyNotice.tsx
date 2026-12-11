// ======== 安全の注意の表示 ========

import type { SafetyLevel } from "../../types/score";
import styles from "./SafetyNotice.module.css";

type SafetyNoticeProps = {
  level: SafetyLevel;
  warnings: string[];
  hour: number;
};

export default function SafetyNotice({
  level,
  warnings,
  hour,
}: SafetyNoticeProps) {
  if (warnings.length === 0) return null;

  return (
    <div className={styles.notice} data-level={level} role="alert">
      <strong>
        {hour}時：{level === "danger" ? "警告" : "注意"}
      </strong>
      <ul className={styles.list}>
        {warnings.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    </div>
  );
}
