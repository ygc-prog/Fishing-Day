// ======== 棒グラフ ========

import type { Maybe } from "../../types/common";
import type { BestTimeRange, HourlyScore } from "../../types/score";
import styles from "./HourlyScoreChart.module.css";
import { formatHour, formatTime, getHour } from "../../utils/format";
import type { TideData } from "../../types/condition";
import { getLevelAt, getTideDirection } from "../../domain/tide/tideStatus";
import { TIDE_EVENT_LABELS } from "../../utils/tideLabels";
import TideCurve from "./TideCurve";
import DataSourceNote from "../common/DataSourceNote";

type HourlyScoreChartProps = {
  hourlyScores: HourlyScore[];
  bestTime: Maybe<BestTimeRange>;
  tide: Maybe<TideData>;
  now: string;
  selectedHour: Maybe<number>; // タップした時刻
  onSelectHour: (hour: number) => void; // 時刻を選んだら呼ぶ
};

const AXIS_HOURS = [0, 6, 12, 18]; // 横軸のメモリ

// 時間を%に変換 グラフの横軸の位置用
const toPercent = (hours: number): string => `${(hours / 24) * 100}%`;

// 文字()がはみ出ないようにする
const getAlign = (position: number): "start" | "center" | "end" => {
  if (position < 2) return "start";
  if (position > 22) return "end";
  return "center";
};

export default function HourlyScoreChart({
  hourlyScores,
  bestTime,
  tide,
  now,
  selectedHour,
  onSelectHour,
}: HourlyScoreChartProps) {
  // タップしてない場合は今の時間帯を表示
  const activeHour = selectedHour ?? getHour(now);
  // タップした時間のデータを取り出す
  const activeItem = hourlyScores.find(
    (item) => getHour(item.time) === activeHour,
  );
  // タップした時間のスコアを取り出す
  const activeScore = activeItem?.result.total ?? null;
  // タップした時間の潮位
  const activeLevel =
    tide && activeItem ? getLevelAt(tide.hourly, activeItem.time) : null;
  // タップした時間の潮の向き
  const activeDirection =
    tide && activeItem ? getTideDirection(tide.events, activeItem.time) : null;

  // その時間がおすすめ時間帯かどうかの判定
  const isRecommended = (hour: number): boolean =>
    bestTime !== null && hour >= bestTime.startHour && hour < bestTime.endHour;

  // 潮のデータがあるかどうか
  const hasTide = tide !== null && tide.hourly.length > 0;

  // 今日の満潮、干潮だけ（翌日の分グラフには出さない）
  const todayEvents =
    tide?.events.filter((event) => event.time.startsWith(now.slice(0, 10))) ??
    [];

  return (
    <>
      {/* 満潮、干潮の時刻と潮位の表示 */}
      {hasTide && (
        <ul className={styles.events}>
          {todayEvents.map((event) => {
            const [hour, minute] = formatTime(event.time)
              .split(":")
              .map(Number);
            // 横軸の位置
            const position = hour + minute / 60;

            return (
              <li
                key={event.time}
                className={styles.event}
                data-align={getAlign(position)} // 文字はみ出ないように
                style={{ left: toPercent(Math.min(position, 24)) }} // 横位置
              >
                <span className={styles.eventName}>
                  {TIDE_EVENT_LABELS[event.type]}
                </span>
                <strong>{formatTime(event.time)}</strong>
                <span className={styles.eventName}>{event.levelCm}cm</span>
              </li>
            );
          })}
        </ul>
      )}
      <div className={styles.plot}>
        {/* おすすめ時間帯の背景色変更 */}
        {bestTime && (
          <span
            className={styles.band}
            style={{
              left: toPercent(bestTime.startHour),
              width: toPercent(bestTime.endHour - bestTime.startHour),
            }}
          />
        )}

        {/* タップした時刻の部分に縦点線、最初は今の時刻に */}
        <span
          className={styles.cursor}
          style={{
            left: toPercent(
              selectedHour !== null
                ? selectedHour + 0.5
                : getHour(now) + Number(now.slice(14, 16)) / 60,
            ),
          }}
        />

        {/* 潮位の線グラフ */}
        {hasTide ? (
          <div className={styles.tide}>
            <TideCurve hourly={tide.hourly} now={now} label="潮位の推移" />
          </div>
        ) : (
          <p className={styles.noTide}>潮位：データ取得不可</p>
        )}

        {/* 評価点の棒グラフ */}
        <div className={styles.chart} role="group" aria-label="時間帯別スコア">
          {hourlyScores.map((item) => {
            const hour = getHour(item.time);
            const score = item.result.total;
            const scoreText = score === null ? "判定不可" : `${score}点`;

            return (
              <button
                key={item.time}
                type="button"
                className={styles.column}
                aria-pressed={hour === activeHour}
                aria-label={`${hour}時 ${scoreText}${isRecommended(hour) ? " おすすめ" : ""}`}
                onClick={() => onSelectHour(hour)}
              >
                <span
                  className={styles.bar}
                  data-recommended={isRecommended(hour)} // おすすめ時間かどうか css用
                  data-empty={score === null} // データがあるかどうか css用
                  style={score === null ? undefined : { height: `${score}%` }} // グラフの高さをスコアに
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* グラフの横軸メモリ(時間) */}
      <div className={styles.axis} aria-hidden="true">
        {AXIS_HOURS.map((hour) => (
          <span key={hour}>{hour}時</span>
        ))}
      </div>

      {/* 凡例 */}
      <ul className={styles.legend}>
        <li>
          <span className={styles.markScore} />
          点数
        </li>
        {bestTime && (
          <li>
            <span className={styles.markBest} />
            おすすめ {formatHour(bestTime.startHour)} 〜{" "}
            {formatHour(bestTime.endHour)}
          </li>
        )}
        <li>
          <span className={styles.markTide} />
          潮位
        </li>
      </ul>

      {/* タップした時刻の詳細データ */}
      <div className={styles.detail} aria-live="polite">
        <p>
          {formatHour(activeHour)}
          <strong>
            {activeScore === null ? "判定不可" : `${activeScore}点`}
          </strong>
          {isRecommended(activeHour) && "（おすすめ）"}
        </p>
        <p>
          潮位 {activeLevel === null ? "データ取得不可" : `約${activeLevel}cm`}
          {activeDirection && `（${activeDirection}）`}
        </p>
      </div>

      {/* 潮位のデータ観測地点 */}
      {hasTide && (
        <>
          <p className={styles.note}>地点：{tide.stationName}</p>
          <DataSourceNote kind="tide" />
        </>
      )}
    </>
  );
}
