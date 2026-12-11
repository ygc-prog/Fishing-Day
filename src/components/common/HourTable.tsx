// ======== 時間ごとの表（0〜23時を横に並べる） ========

import { useEffect, useRef, useState } from "react";
import type { Maybe } from "../../types/common";
import { HOURS } from "../../utils/hours";
import styles from "./HourTable.module.css"
import type { ReactNode, UIEvent } from "react";


export type HourTableRow = {
  label: string; // 項目
  unit: string; // 単位
  values: Maybe<ReactNode>[]; // 0-23時の値（文字のほか、アイコンも入れられる）
  score?: Maybe<number>; // 右端の点数
};

type HourTableProps = {
  rows: HourTableRow[];
  selectedHour: number;
  label: string;
  scoreHead?: string; // 点数の列の見出し
};

// スクロールの位置   なし      左端       途中      右端
type ScrollEdge = "none" | "start" | "middle" | "end";

// スクロールの位置を判定
function getScrollEdge(element: HTMLElement): ScrollEdge {
  // スクロールできる長さ = 要素の横幅 - 見える範囲の横幅
  const maxScroll = element.scrollWidth - element.clientWidth;

  if(maxScroll <= 1) return "none";
  if(element.scrollLeft <= 1) return "start";
  if(element.scrollLeft >= maxScroll - 1) return "end";
  return "middle";
}



// 時間ごとのデータから表を作る
export default function HourTable({rows, selectedHour, label, scoreHead}: HourTableProps) {
  // スクロールする枠
  const scrollRef = useRef<HTMLDivElement>(null);
  // 左の固定の列
  const cornerRef = useRef<HTMLTableCellElement>(null);
  // 右の固定の列
  const scoreRef = useRef<HTMLTableCellElement>(null);
  // 選んだ時刻の列
  const selectedRef = useRef<HTMLTableCellElement>(null);
  const [edge, setEdge] = useState<ScrollEdge>("start");

  // 画面幅が変わったら実行される
  useEffect(() => {
    // HTML要素 ここではスクロールする枠のdivのこと
    const element = scrollRef.current;
    if(element === null)return;
    
    // 画面のサイズが変わったかを監視するやつ
    const observer = new ResizeObserver(() => setEdge(getScrollEdge(element)));
    observer.observe(element); // 監視スタート
    return () => observer.disconnect(); // 監視終了
  }, []);

  // 選んだ時刻の列が中央に来るようスクロール
  useEffect(() => {
    const container = scrollRef.current;
    const selected = selectedRef.current;
    if(container ===  null || selected === null)return;
    
    // 表の左端から選んだ時刻の列の中心までの長さ
    const cellCenter = 
      selected.getBoundingClientRect().left - container.getBoundingClientRect().left +
      container.scrollLeft + selected.offsetWidth / 2;
    // 左の固定列の幅
    const leftFixed = cornerRef.current?.offsetWidth ?? 0;
    // 右の固定列の幅
    const rightFixed = scoreRef.current?.offsetWidth ?? 0;
    // 表の左端から表の固定列を除いた中心までの長さ
    const viewCenter = leftFixed + (container.clientWidth - leftFixed -rightFixed) / 2;

    // 中心までスクロール
    container.scrollTo({left: cellCenter - viewCenter, behavior: "smooth"});
  }, [selectedHour])

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    setEdge(getScrollEdge(event.currentTarget));
  };

  const hasScore = scoreHead !== undefined;


  return (
    <div className={styles.wrapper} data-edge={edge} data-score={hasScore}> 
      <div className={styles.scroll} ref={scrollRef} onScroll={handleScroll}>
        {/* 表タグ table,thead(見出し),tbody(データ部分),tr(行),th(見出しのセル),td(データのセル) */}
        <table className={styles.table} aria-label={label}>
          {/* 見出し */}
          <thead>
            <tr>

              {/* 左端の列の見出し */}
              <th className={styles.corner} scope="col" ref={cornerRef}>時</th>

              {HOURS.map((hour) => (
                <th 
                  key={hour} 
                  scope="col" 
                  data-selected={hour === selectedHour} 
                  ref={hour === selectedHour ? selectedRef : undefined}
                >
                  <span className={styles.hour}>{hour}</span>
                </th>
              ))}

              {/* 右端の列の見出し（ない場合もあり）*/}
              {hasScore && (
                <th className={styles.score} scope="col" ref={scoreRef}>{scoreHead}</th>
              )}
            </tr>
          </thead>
          {/* データ */}
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>

                {/* データの名前 */}
                <th scope="row">
                  <span className={styles.label}>{row.label}</span>
                  <span className={styles.unit}>{row.unit}</span>
                </th>

                {/* データの値 */}
                {row.values.map((value, hour) => ( // 第二引数は要素の番号、今回はそれがそのまま時間になる
                  <td key={hour} data-selected={hour === selectedHour}>
                    {value ?? (
                      <>
                        <span className={styles.missing} aria-hidden="true">-</span>
                        <span className={styles.srOnly}>データ取得不可</span>
                      </>
                    )}
                  </td>
                ))}

                {/* 選んだ時刻の点数 */}
                {hasScore && (
                  <td className={styles.score}>
                    {row.score ?? (
                      <>
                        <span className={styles.missing} aria-hidden="true">-</span>
                        <span className={styles.srOnly}>データ取得不可</span>
                      </>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
