// ======== 読み込んだデータを表示する部分 ========

import { findBestTimeRange } from "../../domain/score/recommend";
import type { FailedData, LoadedConditions } from "../../services/dataSource";
import type { Maybe } from "../../types/common";
import type { FishProfile } from "../../types/fish";
import type { FishingSpot } from "../../types/spot";
import { getHour } from "../../utils/format";
import styles from "../../App.module.css"
import Card from "../common/Card";
import SunTime from "../conditions/SunTime";
import TideStatus from "../conditions/TideStatus";
import HourlyScoreChart from "../charts/HourlyScoreChart";
import FactorTable from "../score/FactorTable";
import ScoreHero from "../score/ScoreHero";
import TodayWeather from "../conditions/TodayWeather";
import { calculateHourlyScores } from "../../domain/score/calculateHourlyScores";
import ErrorMessage from "../common/ErrorMessage";
import SafetyNotice from "../score/SafetyNotice";

// 一部のデータが取れなかった場合のメッセージ
const FAILED_MESSAGES: Record<FailedData, string> = {
  weather: "天気データを取得できませんでした。",
  marine: "海洋データを取得できませんでした。波の情報は別の方法で確認してください。"
};

type ConditionViewsProps = {
  data: LoadedConditions;
  spot: FishingSpot;
  fish: FishProfile;
  selectedHour: Maybe<number>;
  onSelectHour: (hour: number) => void;
  onRetry: () => void; 
};

export default function ConditionViews({
  data,
  spot,
  fish,
  selectedHour,
  onSelectHour,
  onRetry
}: ConditionViewsProps) {
  const { conditions, now, failed } = data;
  const currentHour = getHour(now)
  // 時間ごとのスコア
  const hourlyScores = calculateHourlyScores(conditions, spot, fish);
  // おすすめ時間帯
  const bestTime = findBestTimeRange(hourlyScores, fish.weights, currentHour);
  const activeHour = selectedHour ?? currentHour;
  const activeResult = hourlyScores.find((item) => getHour(item.time) === activeHour)?.result;
  return (
    <>
      {/* 一部のデータの取得に失敗したとき */}
      {failed !== null && (
        <div className={styles.wide}>
          <ErrorMessage message={FAILED_MESSAGES[failed]} onRetry={onRetry} />
        </div>
      )}

      {/* 選んだ時刻の安全の注意（注意がある時だけ。空の枠を作らない） */}
      {activeResult && activeResult.warnings.length > 0 && (
        <div className={styles.wide}>
          <SafetyNotice level={activeResult.safetyLevel} warnings={activeResult.warnings} hour={activeHour} />
        </div>
      )}

      {/* その日のコンディション（魚を変えたら作り直して、ふわっと出し直す） */}
      <div key={`score-${fish.id}`} className={styles.score}>
        <ScoreHero
          date={conditions.date}
          spotName={spot.name}
          fishName={fish.name}
          bestTime={bestTime}
        />
      </div>

      {/* 今日の天気（魚では変わらないので、作り直さない） */}
      <div className={styles.weather}>
        <TodayWeather
          weather={conditions.weather}
          selectedHour={activeHour}
        />
      </div>

      {/* グラフ（魚を変えたら作り直す） */}
      <div key={`chart-${fish.id}`} className={styles.wide}>
        <Card
          title="グラフ"
          aside={
            <SunTime
              sunrise={conditions.astro.sunrise}
              sunset={conditions.astro.sunset}
            />
          }
        >
          <TideStatus
            tide={conditions.tide}
            tideName={conditions.astro.tideName}
            now={now}
          />
          <HourlyScoreChart
            hourlyScores={hourlyScores}
            bestTime={bestTime}
            tide={conditions.tide}
            now={now}
            selectedHour={selectedHour}
            onSelectHour={onSelectHour}
          />
        </Card>
      </div>

      {/* コンディションデータ（魚を変えたら作り直す） */}
      <div key={`factors-${fish.id}`} className={styles.wide}>
        <FactorTable hourlyScores={hourlyScores} selectedHour={activeHour} />
      </div>
    </>
  );
}
