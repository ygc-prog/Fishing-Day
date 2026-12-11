// ======== 数字を0から目標の値まで数え上げる ========

import { useEffect, useState } from "react";
import type { Maybe } from "../types/common";

// target: 止める数字（点数）
export function useCountUp (target: Maybe<number>, duration = 1000): Maybe<number>{
  const [current, setCurrent] = useState(0); // 今表示している数字

  useEffect(() => {
    if(target === null)return;

    const start = performance.now(); // 開始時刻(ページを開いてからの時間)
    let frameId = 0;

    const tick = (now:number) => {
      const progress = Math.min((now - start) / duration, 1); // 進み具合0-1
      const eased = 1 - (1 - progress) ** 3; // イージング
      setCurrent(Math.round(target * eased));

      if(progress < 1){
        frameId = requestAnimationFrame(tick) // まだ終わってなければ次の画面描写直前に実行
      }
    };

    frameId = requestAnimationFrame(tick); // 最初の予約

    return () => cancelAnimationFrame(frameId); // 後片付け
  }, [target, duration]);

  if(target === null) return null;

  return current;
}