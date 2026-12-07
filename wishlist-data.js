/* ============================================================
   wishlist-data.js — ほしい物ウィジェットの共有データ

   運用ルール:
   - 商品ページのURLを共有されたら、商品画像・ブランド・値段を拾って
     Notion「ほしい物」DBと、このファイルの両方に追加する。
   - 買ったら、状態を「買った」にしてクローゼットへ移す。
   - muse's pick: 本人の好み（甘すぎないクラシック、バレエコア、
     レース、リボン、白・クリーム基調、水色の差し色、バーガンディ、
     手仕事感）に合うものに pick: true と pickReason（一言）を付ける。
     上部に大きく紹介される。おすすめは入れ替えてよいが、存在しない
     商品・価格・色を捏造しない。買った/見送りのものは自動で外れる。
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
     addedAt: "2026-12-07",
     pick: true,                 // muse's pick に載せるか（省略可）
     pickReason: "おすすめ理由を一言" // pick のときだけ（省略可）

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
    addedAt: "2026-12-07",
    pick: true,
    pickReason: "リボンの形そのものが主役で、甘すぎずクラシック。REDはバーガンディ寄りの差し色に、LIGHT BLUEは白・クリームの服に合わせやすい色。バレエコアの世界観にそのまま入るバッグだと思う。"
  }
];
