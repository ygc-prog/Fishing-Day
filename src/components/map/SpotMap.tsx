// ======== 釣り場の地図（地理院タイル + Leaflet） ========

import L from "leaflet"
import "leaflet/dist/leaflet.css"
import type { FishingSpot } from "../../types/spot";
import { useEffect, useRef } from "react";
import styles from "./SpotMap.module.css";
import Card from "../common/Card";

// 出典
const ATTRIBUTION = 
  `<a 
    href="https://maps.gsi.go.jp/development/ichiran.html"
    target="_blank"
    rel="noreferrer"
  >
    地理院タイル
  </a>`;

// 地理院のタイルの層を作る
function createGsiLayer(name: string, ext: string): L.TileLayer {
  return L.tileLayer(`https://cyberjapandata.gsi.go.jp/xyz/${name}/{z}/{x}/{y}.${ext}`,{
    minZoom: 5, // 地理院のタイルが５−１８
    maxZoom: 18,
    attribution: ATTRIBUTION // 出典
  });
}

type SpotMapProps = {
  spots: FishingSpot[], // ピンを立てる釣り場
  onSelect: (id: string) => void; // ピンが押された時
};


export default function SpotMap({spots, onSelect}: SpotMapProps) {
  const containerRef = useRef<HTMLDivElement>(null); // 地図を入れるdiv
  const mapRef = useRef<L.Map | null>(null); // 地図 L.Mpa地図の型
  const markerRef = useRef<L.LayerGroup | null>(null); // ピンの入れ物
  const onSelectRef = useRef(onSelect); // 最新のonSelect

  // 最新のonSelectを記憶 (onSelectが変わったら更新)
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect])

  // 地図を作る（1回だけ）
  useEffect(() => {
    if(containerRef.current === null)return;

    const pale = createGsiLayer("pale", "png"); // 淡色地図
    const photo = createGsiLayer("seamlessphoto", "jpg"); //写真地図

    const map = L.map(containerRef.current,{ // 第1引数地図を表示する要素
      center: [35.3, 139.9], // 第2引数 オプション
      zoom: 9,
      layers: [pale]
    });
    // 切り替えボタン
    L.control.layers({地図: pale, 航空写真: photo}).addTo(map)

    mapRef.current = map;
    markerRef.current = L.layerGroup().addTo(map);

    // 後片付け
    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    }
  }, [])

  // 釣り場が変わったらピンを立て直す
  useEffect(() => {
    const map = mapRef.current;
    const markers = markerRef.current;
    if(map === null || markers === null || spots.length === 0) return;

    markers.clearLayers(); // 前のピンを消す
    const icon = L.divIcon({
      className: styles.pinWrap,
      html: `<div class="${styles.pin}"></div>`,
      iconSize: [16, 16]
    });

    // マウスがあるかどうか
    const canHover = window.matchMedia("(hover: hover)").matches;

    spots.forEach((spot) => {
      const marker = L.marker([spot.latitude, spot.longitude], {icon, title: spot.name})
        .bindPopup(
          createPopupContent(spot, () => onSelectRef.current(spot.id)),
          {closeButton: false}
        )
        .addTo(markers); // ピンを追加
      
      if(canHover){
        marker.bindTooltip(spot.name);
      }
    });
  }, [spots])

  return (
    <Card title="釣り場の地図">
      <div className={styles.map} ref={containerRef} /> 
    </Card>
  );
}

// ピンの吹き出しの中身（釣り場の名前と「見る」ボタン）を作る
function createPopupContent(spot: FishingSpot, onOpen: () => void): HTMLElement {
  const wrap = document.createElement("div");
  wrap.className = styles.popup;

  const name = document.createElement("p");
  name.className = styles.popupName;
  name.textContent = spot.name; // 文字のまま入れる（HTMLとして読まれない）

  const button = document.createElement("button");
  button.type = "button";
  button.className = styles.popupButton;
  button.textContent = "この釣り場を見る";
  button.addEventListener("click", onOpen); // 押されたら釣り場の画面へ

  wrap.append(name, button);
  return wrap;
}