
import type { FishingSpot } from "../types/spot";

// 見本データ 釣り場情報
export const fishingSpots: FishingSpot[] = [
  {
    id: "kanaya-port",
    name: "金谷漁港",
    prefecture: "千葉県",
    latitude: 35.1645, // 金谷漁港（OpenStreetMapの地名検索の位置を、港の水面に合わせた値）
    longitude: 139.8212,
    type: "port",
    tideStationCode: "QN"
  },{
    id: "jogashima",
    name: "城ヶ島",
    prefecture: "神奈川県",
    latitude: 35.1307, // 城ヶ島・馬の背洞門のそばの海上の目安
    longitude: 139.6191,
    type: "rock",
    tideStationCode: "Z1"
  },{
    id: "wakasu",
    name: "若洲海浜公園",
    prefecture: "東京都",
    latitude: 35.6237, // 若洲海浜公園のそばの海上の目安
    longitude: 139.84,
    type: "breakwater",
    tideStationCode: "TK"
  },{
    id: "kasai",
    name: "葛西臨海公園",
    prefecture: "東京都",
    latitude: 35.6377, // 葛西海浜公園（人工渚）の海上の目安
    longitude: 139.8518,
    type: "beach",
    tideStationCode: "TK"
  },{
    id: "daikoku",
    name: "大黒ふ頭",
    prefecture: "神奈川県",
    latitude: 35.4491, // 大黒海づり施設の海上の目安
    longitude: 139.6946,
    type: "breakwater",
    tideStationCode: "YK"
  },{
    id: "honmoku",
    name: "本牧ふ頭",
    prefecture: "神奈川県",
    latitude: 35.4289, // 本牧海づり施設の海上の目安
    longitude: 139.6873,
    type: "breakwater",
    tideStationCode: "HM"
  },{
    id: "yokosuka-heisei",
    name: "横須賀・平成町",
    prefecture: "神奈川県",
    latitude: 35.2781, // うみかぜ公園のそばの海上の目安
    longitude: 139.6831,
    type: "breakwater",
    tideStationCode: "QN"
  },{
    id: "misaki-port",
    name: "三崎港",
    prefecture: "神奈川県",
    latitude: 35.1393, // 三崎港の海上の目安
    longitude: 139.6164,
    type: "port",
    tideStationCode: "Z1"
  },{
    id: "enoshima",
    name: "江の島",
    prefecture: "神奈川県",
    latitude: 35.3017, // 江の島ヨットハーバーのそばの海上の目安
    longitude: 139.485,
    type: "rock",
    tideStationCode: "D8"
  },{
    id: "chigasaki-port",
    name: "茅ヶ崎漁港",
    prefecture: "神奈川県",
    latitude: 35.3169, // 茅ヶ崎漁港のある中海岸付近の海上の目安
    longitude: 139.4011,
    type: "port",
    tideStationCode: "D8"
  },{
    id: "hayakawa-port",
    name: "早川漁港",
    prefecture: "神奈川県",
    latitude: 35.2387, // 早川漁港（小田原）の海上の目安
    longitude: 139.1503,
    type: "port",
    tideStationCode: "OD"
  },{
    id: "futtsu-park",
    name: "富津公園（富津岬）",
    prefecture: "千葉県",
    latitude: 35.3133, // 富津岬の先端付近の海上の目安
    longitude: 139.7839,
    type: "beach",
    tideStationCode: "KZ"
  },{
    id: "ichihara-goi",
    name: "市原・五井南海岸",
    prefecture: "千葉県",
    latitude: 35.5297, // 五井南海岸付近の海上の目安
    longitude: 140.0597,
    type: "breakwater",
    tideStationCode: "QL"
  },{
    id: "inage-kaihin",
    name: "稲毛海浜公園",
    prefecture: "千葉県",
    latitude: 35.6201, // 稲毛海浜公園のそばの海上の目安
    longitude: 140.0574,
    type: "beach",
    tideStationCode: "QL"
  },{
    id: "funagata-port",
    name: "船形漁港",
    prefecture: "千葉県",
    latitude: 35.0246, // 船形漁港の水面（OpenStreetMapの地名検索）
    longitude: 139.8471,
    type: "port",
    tideStationCode: "TT"
  },{
    id: "katsuura-port",
    name: "勝浦漁港",
    prefecture: "千葉県",
    latitude: 35.1459, // 勝浦漁港の水面（OpenStreetMapの地名検索）
    longitude: 140.3115,
    type: "port",
    tideStationCode: "ZF"
  },{
    id: "tokawa",
    name: "外川（銚子）",
    prefecture: "千葉県",
    latitude: 35.6957, // 外川漁港のそばの海上の目安
    longitude: 140.8548,
    type: "port",
    tideStationCode: "CS"
  },{
    id: "keihinjima-tsubasa",
    name: "京浜島つばさ公園",
    prefecture: "東京都",
    latitude: 35.5703, // 京浜島つばさ公園のそばの海上の目安
    longitude: 139.7711,
    type: "breakwater",
    tideStationCode: "TK"
  },{
    id: "odaiba",
    name: "お台場海浜公園",
    prefecture: "東京都",
    latitude: 35.6316, // お台場海浜公園のそばの海上の目安
    longitude: 139.7758,
    type: "beach",
    tideStationCode: "TK"
  },{
    id: "ooi-central",
    name: "大井ふ頭中央海浜公園",
    prefecture: "東京都",
    latitude: 35.5868, // 大井ふ頭中央海浜公園のそばの海上の目安
    longitude: 139.7741,
    type: "breakwater",
    tideStationCode: "TK"
  },{
    id: "jonanjima",
    name: "城南島海浜公園",
    prefecture: "東京都",
    latitude: 35.5824, // 城南島海浜公園のそばの海上の目安
    longitude: 139.7853,
    type: "beach",
    tideStationCode: "TK"
  },{
    id: "higashi-ogishima",
    name: "東扇島西公園",
    prefecture: "神奈川県",
    latitude: 35.4853, // 東扇島西公園のそばの海上の目安
    longitude: 139.7441,
    type: "breakwater",
    tideStationCode: "YK"
  },{
    id: "isogo",
    name: "磯子海づり施設",
    prefecture: "神奈川県",
    latitude: 35.4018, // 磯子海づり施設のそばの海上の目安
    longitude: 139.6438,
    type: "breakwater",
    tideStationCode: "HM"
  },{
    id: "umi-no-koen",
    name: "金沢・海の公園",
    prefecture: "神奈川県",
    latitude: 35.3382, // 海の公園のそばの海上の目安
    longitude: 139.6359,
    type: "beach",
    tideStationCode: "HM"
  },{
    id: "kurihama",
    name: "久里浜（ペリー公園）",
    prefecture: "神奈川県",
    latitude: 35.2245, // ペリー公園のそばの海上の目安
    longitude: 139.7143,
    type: "port",
    tideStationCode: "QN"
  },{
    id: "hashirimizu",
    name: "走水港",
    prefecture: "神奈川県",
    latitude: 35.2647, // 走水港のそばの海上の目安
    longitude: 139.727,
    type: "port",
    tideStationCode: "QN"
  },{
    id: "hayama-isshiki",
    name: "葉山・一色海岸",
    prefecture: "神奈川県",
    latitude: 35.2741, // 葉山・一色海岸のそばの海上の目安（港の正確な位置ではない）
    longitude: 139.5701,
    type: "beach",
    tideStationCode: "D8"
  },{
    id: "zaimokuza",
    name: "鎌倉・材木座海岸",
    prefecture: "神奈川県",
    latitude: 35.3025, // 材木座海岸のそばの海上の目安
    longitude: 139.5515,
    type: "beach",
    tideStationCode: "D8"
  },{
    id: "hiratsuka-port",
    name: "平塚港",
    prefecture: "神奈川県",
    latitude: 35.3138, // 平塚港のそばの海上の目安
    longitude: 139.3472,
    type: "port",
    tideStationCode: "D8"
  },{
    id: "oiso-port",
    name: "大磯港",
    prefecture: "神奈川県",
    latitude: 35.306, // 大磯港のそばの海上の目安
    longitude: 139.3188,
    type: "port",
    tideStationCode: "D8"
  },{
    id: "manazuru-port",
    name: "真鶴港",
    prefecture: "神奈川県",
    latitude: 35.1572, // 真鶴港の海上の目安
    longitude: 139.156,
    type: "port",
    tideStationCode: "OD"
  },{
    id: "urayasu",
    name: "浦安の海岸",
    prefecture: "千葉県",
    latitude: 35.6333, // 浦安市の海岸のそばの海上の目安（施設の正確な位置ではない）
    longitude: 139.9275,
    type: "breakwater",
    tideStationCode: "TK"
  },{
    id: "funabashi-port",
    name: "船橋港",
    prefecture: "千葉県",
    latitude: 35.6894, // 船橋港のそばの海上の目安
    longitude: 139.987,
    type: "port",
    tideStationCode: "QL"
  },{
    id: "makuhari",
    name: "幕張の浜",
    prefecture: "千葉県",
    latitude: 35.6386, // 幕張の浜のそばの海上の目安
    longitude: 140.0343,
    type: "beach",
    tideStationCode: "QL"
  },{
    id: "kisarazu-port",
    name: "木更津港（中の島）",
    prefecture: "千葉県",
    latitude: 35.384, // 木更津港・中の島のそばの海上の目安
    longitude: 139.902,
    type: "breakwater",
    tideStationCode: "KZ"
  },{
    id: "takeoka-port",
    name: "竹岡漁港",
    prefecture: "千葉県",
    latitude: 35.2096, // 竹岡漁港の海上の目安
    longitude: 139.8443,
    type: "port",
    tideStationCode: "KZ"
  },{
    id: "tateyama-port",
    name: "館山港",
    prefecture: "千葉県",
    latitude: 34.9872, // 館山港の海上の目安
    longitude: 139.8429,
    type: "port",
    tideStationCode: "TT"
  },{
    id: "kamogawa-port",
    name: "鴨川漁港",
    prefecture: "千葉県",
    latitude: 35.0927, // 鴨川漁港の海上の目安
    longitude: 140.1076,
    type: "port",
    tideStationCode: "ZF"
  }
];