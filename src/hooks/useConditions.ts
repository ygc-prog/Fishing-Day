// ======== 釣り場のデータを読み込むフック ========

import { useEffect, useState } from "react";
import { loadConditions, type LoadedConditions } from "../services/dataSource";
import type { FishingSpot } from "../types/spot";
import type { Maybe } from "../types/common";

// 読み込み終了時の型(成功か失敗か)
type FinishedState = 
| {status: "success"; data: LoadedConditions}
| {status: "error"};

// 読み込み状態の型(途中か完了か)
export type ConditionsState = {status: "loading"} | FinishedState

//フック
export function useConditions(spot: FishingSpot){
  const [retryCount, setRetryCount] = useState(0); //再試行回数
  // 読み込み結果
  const [result, setResult] = useState<Maybe<{key: string; state: FinishedState}>>(null);

  const requestKey = `${spot.id}:${retryCount}`;

  // 釣り場の変更、再試行のたびに読み込み直して結果を保存する
  useEffect(() => {
    const controller = new AbortController();// 通信キャンセル用リモコン

    const load = async () => {
      try{
        // 取得したデータ
        const data = await loadConditions(spot, controller.signal);
        if(controller.signal.aborted) return; // abort()で中止の合図があればtrue 古いリクエストは捨てる
        setResult({key: requestKey, state: {status: "success", data} });
      }catch(error){
        if(controller.signal.aborted) return; // 中止はエラーではない
        console.error(error);
        setResult({key: requestKey, state: {status: "error"} });
      }
    };

    load();

    return () => controller.abort(); // 後片付け 通信終了
  }, [spot, requestKey]);

  // リクエストの結果がまだなければ "loading"
  const state: ConditionsState =
    result?.key === requestKey ? result.state : {status: "loading"};

  const retry = () => setRetryCount((count) => count + 1);

  return { state, retry }
}