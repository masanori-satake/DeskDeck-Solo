# DeskDeck-Solo — Microsoft Edge Add-ons 掲載文（正本）

> DeskDeck-Solo は現時点で Chrome Web Store / Microsoft Edge Add-ons のいずれにも未公開です。本ファイルは公開時に使う掲載文の正本として、README と `_locales` から起こしたものです。
> 掲載文を変更するときは、まず本ファイルを更新してからストア側へ反映してください。短い説明は `projects/app/_locales/` の説明文と一致させます。

## 基本情報

- ストア: Microsoft Edge Add-ons
- Edge 製品 ID（Partner Center）: 未登録（未公開）
- カテゴリ: Productivity（仕事効率化）（ストア側の現行値と未照合。提出時に照合する）
- プライバシーポリシー: リポジトリ内の `PRIVACY.md`（ストア提出時に公開 URL を確定する）

## 名前

- 日本語: DeskDeck-Solo
- English: DeskDeck-Solo

## 短い説明（`_locales` と一致）

### 日本語

```text
Chromebookのタブレットモード向け、大型タッチ操作対応の仮想外付けハードウェアデッキ。完全ローカル。
```

### English

```text
Virtual physical deck controller optimized for Chromebook tablet touch controls. Fully local.
```

## 詳細説明

### 日本語

```text
DeskDeck-Solo は、Chromebook をキーボードから切り離してタブレットモードで使うときのための Chrome 拡張機能です。Chrome サイドパネル内に、物理コントローラーのような大型ノブ、トグルスイッチ、マルチパッドを備えた仮想外付けハードウェアデッキを表示し、小さな操作 UI の誤タップを減らします。

5 種類のプリセットデッキ:
・Media Deck: 動画・音楽再生の音量ダイヤル調整、再生/一時停止、トラック移動、消音
・Meeting Deck: Google Meet / Microsoft Teams のマイク・カメラ切り替え、二段階保護カバー付き離脱スイッチ
・Reader Deck: ズーム調整、フォントサイズ切替、ダークモードトグル、スクロール制御
・Audio Deck: チャンネル別ボリュームフェーダー、マスターイコライザ、音声フィードバック
・Standard Deck: マルチタブ切り替え、新規タブ作成、タブ閉じ、クイックアクション

プライバシー:
・完全ローカル動作。外部サーバーへのネットワーク通信、アクセス解析、トラッキング、広告トラッカーはありません。
・デッキ設定や割り当てはブラウザ内 chrome.storage.local に保持され、ローカル JSON ファイルで出力・復元できます。
```

### English

```text
DeskDeck-Solo is a Chrome extension for using a Chromebook detached from its keyboard in tablet mode. It shows a virtual external hardware deck in the Chrome side panel, with large knobs, toggle switches, and multi-pads like a physical controller, reducing mis-taps on small web UI controls.

Five preset decks:
- Media Deck: volume dial, play/pause, track skip, and mute for video and music
- Meeting Deck: microphone and camera toggles for Google Meet / Microsoft Teams, with a two-step guarded leave switch
- Reader Deck: zoom, font size, dark mode toggle, and scroll control
- Audio Deck: per-channel volume faders, master equalizer, and audio feedback
- Standard Deck: multi-tab switching, new tab, close tab, and quick actions

Privacy:
- Fully local. No network communication with external servers, no analytics, no tracking, and no ad trackers.
- Deck settings and assignments are kept in chrome.storage.local in your browser and can be exported and restored as a local JSON file.
```

## プライバシー関連の申告メモ

Microsoft Edge Add-ons（Partner Center）のプライバシー関連入力（データ収集の申告・プライバシーポリシー URL 等）へ入力する内容のメモ。

- 唯一の目的（日本語）: Chromebook のタブレットモードで、Chrome サイドパネル上の大型タッチ操作デッキからタブ・メディア・会議・閲覧操作を行うこと。
- Single purpose (English): Operate tabs, media, meetings, and reading view from a large touch deck in the Chrome side panel on a Chromebook in tablet mode.
- データ収集の申告: ユーザーデータを収集しない（個人情報・閲覧履歴・利用統計など、すべての区分で「収集しない」）。外部サーバーへの送信、アクセス解析、トラッキングは一切ない。
- 保存先: デッキ設定・割り当ては `chrome.storage.local` のみ。外部へ同期しない。
- リモートコード: 使用しない（同梱コードのみで動作）。
- 権限の理由: `sidePanel` はサイドパネルにデッキを表示するため。`storage` はデッキ設定等をローカル保存するため。`tabs` はタブ切り替え・新規作成・閉じる操作、ズーム、背景タブの消音のため。`scripting` とホスト権限 `<all_urls>` は、表示中の任意のページに対してメディア再生・スクロール・閲覧モード等のデッキ操作を適用するため（対象サイトを限定できない性質の機能であり、ページ内容の収集・送信は行わない）。`power` はデッキ使用中の画面スリープ防止のため。`bookmarks` は現在のページをブックマークに登録する操作のため。
- コンテンツスクリプト: 全 URL 向けの汎用操作用に加え、Google Meet / Microsoft Teams / YouTube 向けの専用操作用スクリプトを同梱する。いずれもローカル操作のみで、データ送信は行わない。
- プライバシーポリシー URL: リポジトリ内の `PRIVACY.md`（ストア提出時に公開 URL を確定する）

## 提出時チェック

- [ ] ストア側の現行文（名前・短い説明・詳細説明・カテゴリ）と本ファイルを照合し、差異があればどちらを正とするか決めて本ファイルへ反映した
- [ ] 短い説明が `projects/app/_locales/ja/messages.json` / `en/messages.json` の説明文と一致している
- [ ] プライバシー申告（データ収集・権限の理由・プライバシーポリシー URL）が現行の manifest の権限と一致している
