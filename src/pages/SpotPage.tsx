// ======== 釣り場のデータページ ========

import { useState } from "react";
import styles from "../App.module.css";
import Header from "../components/layout/Header";
import { fishingSpots } from "../data/spots";
import { fishProfiles } from "../data/fishProfiles";
import FishSelector from "../components/selectors/FishSelector";
import { type Maybe } from "../types/common";
import { useFavorites } from "../hooks/useFavorites";
import FavoriteButton from "../components/selectors/FavoriteButton";
import FavoriteList from "../components/selectors/FavoriteList";
import { useConditions } from "../hooks/useConditions";
import Skeleton from "../components/common/Skeleton";
import ErrorMessage from "../components/common/ErrorMessage";
import ConditionViews from "../components/layout/ConditionViews";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { isString } from "../utils/typeGuards";
import { Link, useNavigate, useParams } from "react-router";
import type { FishingSpot } from "../types/spot";
import SpotPickerDialog from "../components/map/SpotPickerDialog";
import SpotPickerButton from "../components/map/SpotPickerButton";
import Footer from "../components/layout/Footer";



// 外側  URLから釣り場を探す 
export function SpotPage() {
  const {spotId} = useParams(); // URLの:spotid（可変）の部分
  const spot = fishingSpots.find((spot) => spot.id === spotId); // URLと一致する釣り場

  // 該当する釣り場がない場合
  if(!spot) {
    return(
      <>
        <Header />
        <main className={styles.main}>
          <div className={styles.wide}>
            <p>該当する釣り場が見つかりません</p>
            <Link to="/">トップへ戻る</Link>
          </div>
        </main>
      </>
    );
  }

  // 釣り場が変わったら、選んだ時刻などんお状態も作り直す
  return <SpotContent key={spot.id} spot={spot} />;
}

// 内側  釣り場のデータ
function SpotContent({spot}: {spot:FishingSpot}) {
  const navigate = useNavigate(); // 別のページへ移動するフック
  // 地図のダイアログが開いているか
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedFishId, setSelectedFishId] = 
    useLocalStorage<string>("selectedFishId", fishProfiles[0].id, isString);
  const [selectedHour, setSelectedHour] = useState<Maybe<number>>(null);
  const {favoriteIds, toggleFavorite, isFavorite} = useFavorites();
  
  // お気に入りの釣り場のデータ
  const favoriteSpots = favoriteIds.flatMap((id) => 
    fishingSpots.filter((spot) => spot.id === id)
  );

  // idからデータ取得、ない場合は1個目
  // 選択された魚
  const selectedFish =
    fishProfiles.find((fish) => fish.id === selectedFishId) ?? fishProfiles[0];
  // 選んだ釣り場のデータを読みこむ
  const {state, retry} = useConditions(spot);

  // 地図で釣り場が選ばれたら閉じてからその釣り場へ
  const handlePick = (id: string) => {
    setPickerOpen(false);
    navigate(`/spot/${id}`);
  };
  
  return (
    <>
      <Header 
        selector={<SpotPickerButton onClick={() => setPickerOpen(true)}/>}
        // お気に入りボタン
        action={
          <FavoriteButton
            spotName={spot.name}
            isFavorite={isFavorite(spot.id)}
            onToggle={() => toggleFavorite(spot.id)}
          />
        }
      />
      <main className={styles.main}>
        <div className={styles.side}>
          {/* お気に入りの釣り場 */}
          <FavoriteList 
            spots={favoriteSpots}
            selectedId={spot.id}
            currentSpot={spot}
            onSelect={(id) => navigate(`/spot/${id}`)}
          />

          {/* 魚種選択 */}
          <p className={styles.sideHeading}>対象魚</p>
          <FishSelector
            fishList={fishProfiles}
            selectedId={selectedFishId}
            onSelect={setSelectedFishId}
          />
        </div>

        {/* 読み込み中 */}
        {state.status === "loading" && (
          <>
            <div className={styles.score}>
              <Skeleton height={320} label="Loading..." />
            </div>
            <div className={styles.weather}>
              <Skeleton height={200} />
            </div>
            <div className={styles.wide}>
              <Skeleton height={360} />
            </div>
          </>
        )}

        {/* 読み込み失敗 */}
        {state.status === "error" && (
          <div className={styles.wide}>
            <ErrorMessage
              message="データを取得できませんでした。通信状況を確認してください。"
              onRetry={retry}
            />
          </div>
        )}

        {/* 読み込み成功 */}
        {state.status === "success" && (
          <ConditionViews 
            data={state.data}
            spot={spot}
            fish={selectedFish}
            selectedHour={selectedHour}
            onSelectHour={setSelectedHour}
            onRetry={retry}
          />
        )}
      </main>

      <Footer />

      <SpotPickerDialog 
        open={pickerOpen}
        spots={fishingSpots}
        onSelect={handlePick}
        onClose={() => setPickerOpen(false)}
      />
    </>
  );
}


