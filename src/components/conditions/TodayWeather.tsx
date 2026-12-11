// ======== 今日の天気（1日のまとめ + 時間ごとの詳細） ========

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { Maybe } from "../../types/common"
import type { HourlyWeather } from "../../types/condition"
import type { HourTableRow } from "../common/HourTable";
import type { ReactNode } from "react";
import styles from "./TodayWeather.module.css"
import Card from "../common/Card";
import { formatNumber, formatRounded, formatValue, getHour, roundTo, UNAVAILABLE_TEXT } from "../../utils/format";
import { summarizeDay } from "../../domain/weather/daySummary";
import { HOURS } from "../../utils/hours";
import { getWeatherIcon, getWeatherLabel, getWeatherShortLabel } from "../../utils/weatherLabels";
import MetricCard from "./MetricCard";
import HourTable from "../common/HourTable";
import DataSourceNote from "../common/DataSourceNote";


type TodayWeatherProps = {
  weather: Maybe<HourlyWeather[]>;
  selectedHour: number;
};

// 表の一行を作る、引数のpickで項目を選択
function toRow(
  label: string,
  unit: string,
  byHour: Maybe<HourlyWeather>[],
  pick: (item: HourlyWeather) => Maybe<ReactNode>
): HourTableRow{
  return{
    label,
    unit,
    values: byHour.map((item) => (item === null ? null : pick(item)))
  }
}


export default function TodayWeather({weather, selectedHour}: TodayWeatherProps) {
  // 詳細が開いているか
  const [isOpen, setIsOpen] = useState(false);

  if(weather === null){
    return(
      <Card title="今日の天気">
        <p>{UNAVAILABLE_TEXT}</p>
      </Card>
    );
  }

  const summary =summarizeDay(weather);
  const summaryIcon = getWeatherIcon(summary.weatherCode); // 横に文字があるので、アイコンは飾り（読み上げない）
  // 最低、最高気温 どっちかnullなら取得不可
  const temperature = 
    summary.minTemperature === null || summary.maxTemperature === null
      ? UNAVAILABLE_TEXT
      : `${roundTo(summary.minTemperature, 1)}〜${roundTo(summary.maxTemperature, 1)}°C`; // 整数に四捨五入
  // 降水確率の平均は、10%単位に四捨五入
  const avgProbability =
    summary.avgPrecipitationProbability === null ? null : roundTo(summary.avgPrecipitationProbability, 10);
  // 雨量の平均は、小数1桁に四捨五入
  const avgPrecipitation =
    summary.avgPrecipitation === null ? null : roundTo(summary.avgPrecipitation, 0.1);
  //1日分の時間ごとのデータ
  const byHour = HOURS.map((hour) =>
    weather.find((item) => getHour(item.time) === hour) ?? null);

  // 表にそれぞれの項目のデータを入れる
  const rows = [
    toRow("天気", "", byHour, (item) => {
      if(item.weatherCode === null) return null;
      const icon = getWeatherIcon(item.weatherCode);
      const name = getWeatherShortLabel(item.weatherCode);
      // アイコンがない天気は、今までどおり文字で出す
      return icon === null
        ? name
        : <FontAwesomeIcon icon={icon} className={styles.cellIcon} aria-label={name} />; // 読み上げでは名前を伝える
    }),  // これ以降の三つはformatNumber・formatRoundedでnullの処理済み
    toRow("気温", "°C", byHour, (item) => formatRounded(item.temperature, 1)), // 整数
    toRow("降水確率", "%", byHour, (item) => formatRounded(item.precipitationProbability, 10)), // 10%単位
    toRow("雨量", "mm", byHour, (item) => formatNumber(item.precipitation))
  ];

  return (
    <Card
      title="今日の天気"
      aside={
        <button  // 詳細ボタン
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls="weather-detail"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "詳細を閉じる ▲" : "詳細 ▼"}
        </button>
      }
    >
      <div className={styles.body} data-open={isOpen}>
        {/* 今日の天気情報 */}
        <div className={styles.summary}> 
          <p className={styles.weather}>
            {summaryIcon && <FontAwesomeIcon icon={summaryIcon} className={styles.weatherIcon} />}
            {getWeatherLabel(summary.weatherCode)}
          </p>
          <dl className={styles.tiles}>
            <MetricCard label="気温" value={temperature} />
            <MetricCard label="降水確率（平均）" value={formatValue(avgProbability, "%", "")} />
            <MetricCard label="雨量（平均）" value={formatValue(avgPrecipitation, "mm/h", "")} />
          </dl>
        </div>

        {isOpen && (
          <div id="weather-detail" className={styles.detail}>
            <p className={styles.heading}>時間ごとの天気</p>
            <HourTable rows={rows} selectedHour={selectedHour} label="時間ごとの天気" />
          </div>
        )}
      </div>
      <DataSourceNote />
    </Card>
  )
}
