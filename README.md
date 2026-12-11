# FISHING DAY 🎣 今日、釣り行く？

関東（神奈川・東京・千葉）の海釣りスポットの「今日の釣りのコンディション」を、天気・波・水温・潮から100点満点で表示するWebアプリです。

**デモ：** https://fishing-day-〜.vercel.app

<p>
  <img src="docs/images/spot.png" alt="釣り場の画面" width="300">
  <img src="docs/images/data.png" alt="データ画面" width="300">
</p>

## 主な機能

- **地図から釣り場を選ぶ**：釣り場を、地図のピンから選べます
- **コンディションの点数**：魚（5種類）ごとに、その日の点数とおすすめの時間帯を表示します
- **24時間のグラフ**：時間ごとの点数の棒グラフと潮位の曲線を、同じ時間軸に重ねて表示します
- **評価の根拠**：風・波・水温・潮・時間帯・月の、時間ごとの値と点数を表で確認できます
- **安全の注意**：強風や高波の時は、点数より先に注意を表示します
- **お気に入り**：よく行く釣り場を登録できます（ブラウザに保存）

## 使った技術

| 分類 | 使ったもの |
|---|---|
| 画面 | React 19 / TypeScript / Vite |
| 画面の切り替え | React Router |
| 地図 | Leaflet ＋ 地理院タイル |
| アイコン | Font Awesome |
| テスト | Vitest |
| スタイル | CSS Modules（CSS変数でデザインの値を管理） |

## 工夫した点

- **点数の計算を画面から切り離した**
  計算は `src/domain/` に純粋な関数としてまとめ、Vitestでテストしています。魚ごとに項目の重みを変え、取れなかったデータは計算から外します。
- **データが一部取れなくても表示する**
  天気と海のデータは別々に取得し、片方が失敗しても、取れた分だけで点数と表を表示します。取得したデータはキャッシュし、同じ通信を繰り返さないようにしています。
- **スマホとPCで配置を変えた**
  スマホは縦に1列、PCはグリッドで横に並べます。時間ごとの表は、選んだ時刻が中央に来るようにスクロールします。

## 動かし方

```bash
npm install
npm run dev
```

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発用サーバーを起動 |
| `npm run build` | 本番用にビルド |
| `npm run test` | テストを実行 |
| `npm run lint` | コードのチェック |
| `npm run convert:tide` | `tide-raw/` の潮位表をJSONに変換 |

## フォルダ構成

```
src/
├── pages/       画面（トップ・釣り場）
├── components/  画面の部品
├── domain/      点数・潮・天気の計算（画面に依存しない）
├── services/    データの取得とキャッシュ
├── hooks/       カスタムフック（お気に入りの保存など）
├── data/        釣り場・魚・潮位のデータ
├── types/       型
└── utils/       表示用の小さな関数
```

## 注意

- 点数は釣りの条件の目安です。釣果や安全を保証するものではありません。
- 釣りができるかどうかは場所ごとに違います。現地の掲示を必ず確認してください。

## 出典

- 天気・波・水温：[Open-Meteo.com](https://open-meteo.com/)（CC BY 4.0）
- Generated using E.U. Copernicus Marine Service Information（[moi-00017](https://doi.org/10.48670/moi-00017), [moi-00016](https://doi.org/10.48670/moi-00016)）
- 潮位：[気象庁ホームページ「潮位表」](https://www.data.jma.go.jp/kaiyou/db/tide/suisan/index.php)を加工して作成
- 地図：[地理院タイル](https://maps.gsi.go.jp/development/ichiran.html)