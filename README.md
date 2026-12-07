# book shelf! ウィジェット

Notionに埋め込む読書本棚。部品ごとの単体ウィジェットと、全部入りプレビューがある。

## ウィジェットURL

- panel（what i read）: https://yuzushio98-coder.github.io/hon-8f3ka2/panel.html
- calendar: https://yuzushio98-coder.github.io/hon-8f3ka2/calendar.html （初期月は `?year=2026&month=12` で指定可）
- shelf of years: https://yuzushio98-coder.github.io/hon-8f3ka2/shelf.html
- awards: https://yuzushio98-coder.github.io/hon-8f3ka2/awards.html
- 全部入りプレビュー: https://yuzushio98-coder.github.io/hon-8f3ka2/

## Notionでの並べ方のおすすめ

1. panel と calendar を横並びのカラムに埋め込む
2. その下に読書記録データベース
3. shelf を埋め込む
4. awards を埋め込む

## データ更新

本の追加・状態変更・quote・awards は `data.js` だけを編集して再公開する。
全ウィジェットが `data.js` / `common.js` / `common.css` を共有している。
公開リポジトリのため、ハイライト本文・感想は入れない。
