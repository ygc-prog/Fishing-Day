
import type { Maybe } from "../../types/common";
import type { FactorKey, FactorResult, HourlyScore } from "../../types/score"
import { formatNumber, formatRounded, formatSigned, UNAVAILABLE_TEXT } from "../../utils/format";
import Card from "../common/Card";
import DataSourceNote from "../common/DataSourceNote";
import type { HourTableRow } from "../common/HourTable";
import HourTable from "../common/HourTable";
import styles from "./FactorTable.module.css"


type FactorTableProps = {
  hourlyScores: HourlyScore[];
  selectedHour: number;
}

// 時間ごとの表にする項目(並び順もこのまま)
const HOURLY_FACTORS: {
  key: FactorKey;
  label: string;
  unit: string;
  format: (value: Maybe<number>) => Maybe<string>; // 値を文字にする関数
}[] = [
  { key: "wind", label: "風", unit: "m/s", format: formatNumber },
  { key: "wave", label: "波", unit: "m", format: formatNumber },
  { key: "waterTemp", label: "水温", unit: "°C", format: (value) => formatRounded(value, 1) }, // 整数
  { key: "tide", label: "潮", unit: "変化cm/h", format: formatSigned },
];

// ある時刻の一つの項目の結果
const findFactor = (
  hourlyScore: HourlyScore | undefined,
  key: FactorKey,
): FactorResult | null => 
  hourlyScore?.result.factors.find((factor) => factor.key === key) ?? null;



export default function FactorTable({hourlyScores, selectedHour}: FactorTableProps) {
  // 選んだ時間のデータ
  const selected = hourlyScores[selectedHour];

  // 表のデータと点数
  const rows: HourTableRow[] = HOURLY_FACTORS.map(({key, label, unit, format}) => ({
    label,
    unit,
    values: hourlyScores.map((hourlyScore) => format(findFactor(hourlyScore, key)?.value ?? null)),
    score: findFactor(selected, key)?.score ?? null
  }));

  // 時間帯と月
  const singles = [
    {key: "timeOfDay" as const, label: "時間帯"},
    {key: "moon" as const, label: "月"}
  ].map(({key, label}) => {
    const factor = findFactor(selected, key);
    return {
      key,
      label,
      text: factor === null || factor.score === null ? UNAVAILABLE_TEXT : factor.reasons.join("・"),
      score: factor?.score ?? null
    }
  })
  return (
    <Card title="コンディションデータ">
      <p className={styles.coverage}>
        データ取得率：{selected?.result.coverage} %
      </p>

      {/* データの表 */}
      <HourTable
        rows={rows}
        selectedHour={selectedHour}
        label="時間ごとのコンディションデータ"
        scoreHead="点数"
      />

      {/* 時間帯と月の情報 */}
      <dl className={styles.singles}>
        {singles.map((item) => (
          <div key={item.key} className={styles.single}>
            <dt className={styles.name}>{item.label}</dt>
            <dd className={styles.data}>{item.text}</dd>
            <dd className={styles.points}>{item.score === null ? "ー" : `${item.score}点`}</dd>
          </div>
        ))}
      </dl>
      
      <p className={styles.note}>ーはデータ取得不可</p>
      <DataSourceNote kind="marine" />
    </Card>
  )
}
