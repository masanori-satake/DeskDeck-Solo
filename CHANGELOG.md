# Changelog

## [0.3.23] - 2026-12-08

### English

- Reworked the README into the series-standard bilingual form: badges and a language switcher at the top (still no store badge, as DeskDeck-Solo is not yet published), then the full English text followed by the full Japanese text with the same sections. The English text is new; the Japanese text was revised to match. Descriptions of the five preset decks were checked against the implementation and corrected where they had drifted (for example, the Meeting Deck's guarded camera flip switch and the Reader Deck's brightness and reader-view controls), and the claim of JSON backup/restore, which is not implemented, was removed. No functional change.

### 日本語

- README をシリーズ標準の二言語形式に整えた。冒頭にバッヂと言語切替を置き（未公開のためストアバッヂは無しのまま）、英語全文のあとに同じ節構成の日本語全文を続ける形にした。英語側は新規追加で、日本語側もそれに合わせて推敲した。5種類のプリセットデッキの説明は実装と照合し、ずれていた箇所（Meeting Deck の保護カバー付きカメラ用フリップスイッチ、Reader Deck の明るさ調整とリーダービューなど）を直した。また、未実装の JSON バックアップ・復元の記述は削除した。機能の変更はない。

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
