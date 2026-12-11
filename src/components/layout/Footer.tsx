// ======== フッター 注意事項とデータの出典 ========

import styles from "./Footer.module.css"


export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>ご利用にあたって</h2>
        <ul className={styles.list}>    
          <li>このアプリは、釣りの条件の目安を表示するものです。釣果や安全を保証しません。</li>
          <li>釣りができるかどうかは、場所ごとに違います。立入や釣りの禁止などの掲示を、現地で必ず確認してください。</li>
          <li>釣り場の位置は、数百m〜1km程度の目安です。波・水温は沖合の予測値で、岸の状況とは異なります。</li>
          <li>天候や海の状況は変わります。無理をせず、ご自身の判断で行動してください。</li>
        </ul>

        <h2 className={styles.heading}>出典</h2>
        <ul className={styles.list}>
          <li>
            天気・波・水温：
            <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a>
            （CC BY 4.0）
          </li>
          <li lang="en">
            generated using E.U. Copernicus Marine Service Information（
            <a href="https://doi.org/10.48670/moi-00017" target="_blank" rel="noreferrer">moi-00017</a>
            {", "}
            <a href="https://doi.org/10.48670/moi-00016" target="_blank" rel="noreferrer">moi-00016</a>
            ）
          </li>
          <li>
            潮位：
            <a
              href="https://www.data.jma.go.jp/kaiyou/db/tide/suisan/index.php"
              target="_blank"
              rel="noreferrer"
            >
              気象庁ホームページ「潮位表」
            </a>
            を加工して作成
          </li>
          <li>
            地図：
            <a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noreferrer">
              地理院タイル
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
