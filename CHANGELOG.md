# Changelog

## [0.3.22] - 2026-12-08

### English

- Added the canonical store listing copy under `store-listing/` (Chrome Web Store and Microsoft Edge Add-ons: name, short and detailed descriptions in Japanese and English, category, and privacy declaration notes), and linked to it from the README. DeskDeck-Solo is not yet published on either store; the copy was drafted from the README and `_locales` as the canonical text to use at publication time. No extension behavior changes.

### 日本語

- ストア掲載文の正本を `store-listing/` に追加しました（Chrome Web Store / Microsoft Edge Add-ons それぞれの名前・短い説明・詳細説明の日英、カテゴリ、プライバシー関連の申告メモ）。README から正本へのリンクも追加しています。DeskDeck-Solo は両ストアとも未公開のため、公開時に使う正本として README と `_locales` から起こしました。拡張機能の動作に変更はありません。

## [0.3.21] - 2026-12-08

### English

- Added this changelog to record changes from this version onward.
- Audited the codebase for native `confirm()` / `alert()` calls and confirmed none remain, so no dialog changes were needed.

### 日本語

- 本バージョン以降の変更を記録するため、この変更履歴を新設しました。
- ブラウザ標準の `confirm()` / `alert()` の残存を棚卸しし、残っていないことを確認しました。そのためダイアログの変更は不要でした。
