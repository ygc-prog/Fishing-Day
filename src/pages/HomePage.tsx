// ======== トップページ ========

import { useNavigate } from "react-router";
import { fishingSpots } from "../data/spots";
import styles from "./HomePage.module.css"
import { useFavorites } from "../hooks/useFavorites";
import FavoriteList from "../components/selectors/FavoriteList";
import Footer from "../components/layout/Footer";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import SpotPickerDialog from "../components/map/SpotPickerDialog";

export default function HomePage() {
  const navigate = useNavigate();
  const {favoriteIds} = useFavorites();

  // 地図が開いているか
  const [pickerOpen, setPickerOpen] = useState(false);

  // お気に入りの釣り場のデータ
  const favoriteSpots = favoriteIds.flatMap((id) => 
    fishingSpots.filter((spot) => spot.id === id)
  );

  // 釣り場の画面へ移動
  const goToSpot = (id: string) => navigate(`/spot/${id}`);

  const handlePick = (id: string) => {
    setPickerOpen(false);
    goToSpot(id);
  };

  return (
    <>
      <main className={styles.main}>
        <div>
          <h1 className={styles.logo}>
            <span className={styles.logoLine}>FISHING</span>{" "}
            <span className={`${styles.logoLine} ${styles.accent}`}>DAY</span>
          </h1>
          <p className={styles.tagline}>今日、釣り行く？</p>
        </div>

        {/* 地図ボタン */}
        <button type="button" className={styles.cta} onClick={() => setPickerOpen(true)}>
          <FontAwesomeIcon icon={faLocationDot} className={styles.ctaIcon} />
          地図から釣り場を探す
        </button>

        {/* お気に入り */}
        <section className={styles.favorite}>
          <h2 className={styles.favoritesHeading}>お気に入り</h2>
          <FavoriteList spots={favoriteSpots} onSelect={goToSpot} variant="center"/>
        </section>
      </main>

      <Footer />

      {/* 地図ダイアログ */}
      <SpotPickerDialog 
        open={pickerOpen}
        spots={fishingSpots}
        onSelect={handlePick}
        onClose={() => setPickerOpen(false)}
      />
    </>
    );
}
