/* ============================================================
   closet-data.js — クローゼットウィジェットの共有データ

   運用ルール:
   - 商品ページのURLを共有されたら、商品画像・ブランド・値段を拾って
     Notion「クローゼット」DBと、このファイルの両方に追加する。
   - notionUrl（そのアイテムのNotionページURL）は必須。
     ウィジェットでアイテムをクリックするとそのページへ飛ぶ。
   - 購入日が分からない過去のものは、DBの「購入時期」に
     「〜2026.12以前」を付け、購入日は空欄にする。
     購入時期の選択肢: 〜2026.12以前 / 2027 / 2028 / 2029 / 2030
   - 画像はモデルなし・アイテム単体・白背景のものを選ぶ
     （モデル着用写真は使わない）。ウィジェット側で
     mix-blend-mode: multiply により白地に溶け込む透過風表示になる。
   - サイズ（size）と色（color）は検索・絞り込み対象。
     色は統一表記にする（例: "05 GRAY"、"ブラック" などブランド表記を保持）。
     サイズは "M"、"24.5cm"、"フリー" のような表記。
   - このリポジトリは公開。載せてよいのはアイテム名・ブランド・
     商品画像・値段・カテゴリ・季節・色・サイズまで。
     メモ本文などの私的な中身は絶対に入れない。

   アイテムの形:
   {
     name: "アイテム名",
     brand: "ブランド",
     category: "トップス",   // トップス/ボトムス/ワンピース/アウター/シューズ/バッグ/小物/アクセサリー
     seasons: ["春","秋"],   // 春/夏/秋/冬/通年
     color: "05 GRAY",       // 統一表記。検索・色フィルタ対象
     size: "M",              // 検索・サイズフィルタ対象。なければ ""
     image: "商品画像URL",
     price: 12800,           // 円。なければ null
     status: "愛用中",        // 愛用中/検討中/手放した
     notionUrl: "https://app.notion.com/p/..."
   }
   ============================================================ */

var CLOSET_ITEMS = [
  {
    name: "タックワイドパンツ（グレー）",
    brand: "ユニクロ",
    category: "ボトムス",
    seasons: ["通年"],
    color: "05 GRAY",
    size: "M",
    image: "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/495815/item/goods_05_495815_3x4.jpg",
    price: 4990,
    status: "愛用中",
    notionUrl: "https://app.notion.com/p/42f5898bf2b5813e8709d22b51bc3dd5"
  },
  {
    name: "タックワイドパンツ（ブラック）",
    brand: "ユニクロ",
    category: "ボトムス",
    seasons: ["通年"],
    color: "09 BLACK",
    size: "M",
    image: "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/495815/item/goods_09_495815_3x4.jpg",
    price: 4990,
    status: "愛用中",
    notionUrl: "https://app.notion.com/p/42f5898bf2b581828a2bdeaa44993b39"
  },
  {
    name: "タックワイドパンツ（ナチュラル）",
    brand: "ユニクロ",
    category: "ボトムス",
    seasons: ["通年"],
    color: "30 NATURAL",
    size: "M",
    image: "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/495815/item/goods_30_495815_3x4.jpg",
    price: 4990,
    status: "愛用中",
    notionUrl: "https://app.notion.com/p/42f5898bf2b5814c9e72eb487cb15ff2"
  }
];
