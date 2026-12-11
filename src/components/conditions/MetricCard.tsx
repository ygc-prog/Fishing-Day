// ======== 数値カード1枚（項目名と値） ========

import { UNAVAILABLE_TEXT } from "../../utils/format";
import styles from "./MetricCard.module.css"

type MetricCardProps = {
  label: string; // 項目名
  value: string; 
};


export default function MetricCard({label, value}: MetricCardProps) {
  return (
    <div className={styles.card}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value} data-unavailable={value === UNAVAILABLE_TEXT}>
        {value}
      </dd>
    </div>
  )
}
