// ======== データの出典の表示 ========

import { DATA_SOURCE } from "../../services/dataSource"
import styles from "./DataSourceNote.module.css"


type DataSourceNoteProps = {
  kind?: "weather" | "marine" | "tide"
};

// Open-Meteoへのリンク
function OpenMeteoLink(){
  return(
    <>
      <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
        Open-Meteo.com
      </a>
      {/* ライセンス */}
      （CC BY 4.0） 
    </>
  )
}
export default function DataSourceNote({kind ="weather"}: DataSourceNoteProps) {
  if(DATA_SOURCE === "mock"){
    return <p className={styles.note}>サンプルデータ</p>
  }

  if(kind === "weather"){
    return (
      <p className={styles.note}>
      天気データ：<OpenMeteoLink />
      </p>
    )
  }

  if(kind === "tide"){
    return(
      <div className={styles.note}>
        <p>潮位は天文潮の予測値です。気圧や風の影響で、実際の潮位とは異なることがあります。</p>
        <p>潮回り（大潮・小潮など）は、日本水路協会の区分を参考にアプリで計算した目安です。実際の干満差は場所や日によって異なります。</p>
        <p>
          出典：
          <a
            href="https://www.data.jma.go.jp/kaiyou/db/tide/suisan/index.php"
            target="_blank"
            rel="noreferrer"
          >
            気象庁ホームページ「潮位表」
          </a>
          を加工して作成
        </p>
      </div>
    )
  }

  return (
    <div className={styles.note}>
      <p>波・水温は沖合の予測値です。岸の状況とは異なることがあります。</p>
      <p>
        データ：<OpenMeteoLink />
      </p>
      {/* 波・水温の提供元の指定された表記 */}
      <p lang="en">
        generated using E.U. Copernicus Marine Service Information（
        <a href="https://doi.org/10.48670/moi-00017" target="_blank" rel="noreferrer">
          moi-00017
        </a>
        {", "}
        <a href="https://doi.org/10.48670/moi-00016" target="_blank" rel="noreferrer">
          moi-00016
        </a>
        ）
      </p>
    </div>
  )
}
