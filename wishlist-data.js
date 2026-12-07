/* ============================================================
   wishlist-data.js — ほしい物ウィジェットの共有データ

   運用ルール:
   - 商品ページのURLを共有されたら、商品画像・ブランド・値段を拾って
     Notion「ほしい物」DBと、このファイルの両方に追加する。
   - 買ったら、状態を「買った」にしてクローゼットへ移す。
   - このリポジトリは公開。載せてよいのはアイテム名・ブランド・
     商品画像・値段・カテゴリ・色・サイズ・優先度・状態まで。
     メモ本文などの私的な中身は絶対に入れない。

   アイテムの形:
   {
     name: "アイテム名",
     brand: "ブランド",
     category: "バッグ",        // 服/シューズ/バッグ/小物/アクセサリー/暮らし/その他
     color: "RED",
     size: "F",
     image: "https://...jpg",   // 商品画像URL
     productUrl: "https://...", // クリックで開く商品ページ
     notionUrl: "https://app.notion.com/p/...",
     price: 13200,
     priority: "★★★",          // ★★★/★★/★ or null
     status: "ほしい",           // ほしい/検討中/買った/見送り
     addedAt: "2026-12-07"
   }
   ============================================================ */

var WISHLIST = [
  {
    name: "BOW FORM BAG",
    brand: "ANDRÉSD",
    category: "バッグ",
    color: "RED / LIGHT BLUE / SILVER",
    size: "F",
    image: "https://www.andresd.co.jp/cdn/shop/files/80033rd-2.jpg?v=1794817294&width=1200",
    productUrl: "https://www.andresd.co.jp/products/80033",
    notionUrl: "https://app.notion.com/p/42f5898bf2b581e28f54ef794fd9a794",
    price: 13200,
    priority: null,
    status: "ほしい",
    addedAt: "2026-12-07"
  }
];
