import type { FishProfile } from "../types/fish";

// 見本データ 魚情報
export const fishProfiles: FishProfile[] = [
  {
    id: "seabass",
    name: "シーバス",
    weights: { // 項目の比重
      wind:15,
      wave:10,
      tide:35,
      waterTemp: 10,
      weather:10,
      timeOfDay:18,
      moon:2
    },
    waterTempRange: {best:[15,23], limit:[8,28]},
    preferredTime: "mazume"
  },{
    id: "aji",
    name: "アジ",
    weights: {
      wind:15,
      wave:15,
      tide:25,
      waterTemp:15,
      weather:5,
      timeOfDay:23,
      moon:2
    },
    waterTempRange: {best:[16,24], limit:[12,28]},
    preferredTime: "mazume"
  },{
    id: "mebaru",
    name: "メバル",
    weights: {
      wind:20,
      wave:10,
      tide:20,
      waterTemp:15,
      weather:5,
      timeOfDay:22,
      moon:8
    },
    waterTempRange: {best:[10,16], limit:[7,22]},
    preferredTime: "night"
  },{
    id: "kurodai",
    name: "クロダイ",
    weights: {
      wind:15,
      wave:15,
      tide:30,
      waterTemp:15,
      weather:10,
      timeOfDay:13,
      moon:2
    },
    waterTempRange: {best:[15,25], limit:[8,29]},
    preferredTime: "any"
  },{
    id: "aoriika",
    name: "アオリイカ",
    weights: {
      wind:17,
      wave:18,
      tide:22,
      waterTemp:23,
      weather:8,
      timeOfDay:10,
      moon:2
    },
    waterTempRange: {best:[18,25], limit:[15,28]},
    preferredTime: "mazume"
  }
]