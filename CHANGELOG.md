# Changelog

## [0.3.26] - 2026-12-28

### English

- Added unit tests for `calculateDimmerOpacity` in `projects/app/src/lib/system.js` (`tests/system.test.js`), covering brightness percentages and decimals, `isBrightnessValue=false` opacity percentages and decimals, non-numeric inputs, and the `[0.0, 0.8]` clamping range. No production code changes.

### 日本語

- `projects/app/src/lib/system.js` の `calculateDimmerOpacity` に対する単体テスト（`tests/system.test.js`）を追加しました。明るさの百分率・小数、`isBrightnessValue=false` 時の不透明度の百分率・小数、数値でない入力値、および結果が常に `0.0`〜`0.8` の範囲に収まることを確認しています。本体コードの変更はありません。

## [0.3.25] - 2026-12-27

### English

- Reworded the detailed descriptions in the canonical store listing copy (`store-listing/chrome.md` and `store-listing/edge.md`, Japanese and English) so the supported services are each stated in their own sentence as part of the feature description, instead of appearing as a slash-separated list: track skip support on YouTube is now its own sentence under the Media Deck, and Google Meet and Microsoft Teams support is its own sentence under the Meeting Deck. DeskDeck-Solo is not yet published on either store, so this canonical copy will be used as-is at first submission; no dashboard change is needed now. Also fixed three pre-existing markdownlint errors (trailing colons in headings in `docs/workflow-guidelines.md`) that were failing pre-commit.ci. No functional change.

### 日本語

- ストア掲載文の正本（`store-listing/chrome.md` と `store-listing/edge.md`、日英）の詳細説明を書き換え、対応サービス名がスラッシュ区切りの列挙に見えないよう、機能説明の中でそれぞれ別々の文で述べる形にしました。YouTube でのトラック移動対応は Media Deck の中で独立した文にし、Google Meet と Microsoft Teams への対応は Meeting Deck の中で独立した文にしています。DeskDeck-Solo は両ストアとも未公開のため、この正本を初回提出時にそのまま使います。現時点でダッシュボード側の変更は不要です。あわせて、pre-commit.ci を失敗させていた既存の markdownlint エラー3件（`docs/workflow-guidelines.md` の見出し末尾のコロン）も直しました。機能の変更はありません。

## [0.3.24] - 2026-12-20

### English

- Added a standalone privacy policy page (`projects/web/privacy.html`, English and Japanese, last updated 2026-12-20) in the series-standard form, pointed the README privacy badge at the published URL, and fixed the landing page privacy link, which pointed at the site root (`/privacy.html`) instead of the project page. `PRIVACY.md` and the root `privacy.html` were brought in line with the same text. The policy states the actual behaviour verified against the code: only the deck configuration is stored, in `chrome.storage.local`; meeting links are not stored (the Meeting Deck operates the Teams/Meet page controls in place); the bookmark action saves the active tab title and URL into the browser's own bookmarks at your request; and there are no external requests (100% Local). No functional change.

### 日本語

- シリーズ標準の型で、独立したプライバシーポリシーページ（`projects/web/privacy.html`、日英併記、最終更新日2026-12-20）を新設し、READMEのプライバシーバッヂを公開URLへ向けました。ランディングページのプライバシーリンクがサイトルート（`/privacy.html`）を指していたのも、プロジェクト内ページへの相対リンクに直しています。`PRIVACY.md` とルートの `privacy.html` も同じ内容に揃えました。内容は実コードで裏を取った実態どおりで、保存するのは `chrome.storage.local` のデッキ設定だけ、会議リンクは保存しない（Meeting DeckはTeams/Meetページの操作部品をその場で操作する）、ブックマーク操作では表示中タブのタイトルとURLが利用者の操作でブラウザ自身のブックマークに保存される、外部通信はない（100% Local）ことを明記しています。機能の変更はありません。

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
