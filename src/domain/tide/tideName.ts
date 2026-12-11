// ======== 潮回り（大潮・中潮など）の判定 ========
// 区分の出典：日本水路協会 MIRC「科学的な潮名の決め方」
// （日本時間0時の、月と太陽の黄経差で決める）

import type { TideName } from "../../types/condition";
import { getSunMoonAngle, wrap360 } from "../moon";

// 角度差に17を足した値で見る。「この角度の手前まで」がその潮名
const TIDE_RANGES = [
  [48, "大潮"], // 元の 343〜 31度
  [84, "中潮"], //       31〜 67
  [120, "小潮"], //      67〜103
  [132, "長潮"], //     103〜115
  [144, "若潮"], //     115〜127
  [180, "中潮"], //     127〜163
  [228, "大潮"], //     163〜211
  [264, "中潮"], //     211〜247
  [300, "小潮"], //     247〜283
  [312, "長潮"], //     283〜295
  [324, "若潮"], //     295〜307
  [360, "中潮"], //     307〜343
] as const;

export function getTideName(date: string): TideName {
  // 17を足すと、大潮の始まり(343度)が0度になり、表を上から順に引ける
  const shifted = wrap360(getSunMoonAngle(date) + 17);
  // shifted より大きい「ここまで」を持つ、最初の区間
  const range = TIDE_RANGES.find(([limit]) => shifted < limit);
  return range ? range[1] : "中潮"; // 表は360で終わるので、通常ここには来ない
}
