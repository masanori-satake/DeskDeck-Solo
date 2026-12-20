# Privacy Policy / プライバシーポリシー

Target extension / 対象拡張機能: DeskDeck-Solo

Last updated / 最終更新日: 2026-12-20

Developer / 開発者: masanori-satake

**100% Local / 完全ローカル**

The canonical published version of this policy is
<https://masanori-satake.github.io/DeskDeck-Solo/privacy.html>
(source: `projects/web/privacy.html`). This file carries the same
content for readers browsing the repository.

本ポリシーの公開版は
<https://masanori-satake.github.io/DeskDeck-Solo/privacy.html>
（原稿: `projects/web/privacy.html`）です。本ファイルはリポジトリを
閲覧する読者向けに同じ内容を載せています。

## English

### 1. Basic policy

The developer does not collect any user data. DeskDeck-Solo contains no
telemetry, analytics, advertising, or tracking, and it makes no
external network requests. It has no server of its own and no sync
feature.

### 2. Data handled and where it is stored

The only data stored by the extension is your deck configuration: the
active deck, slot states and slot-to-action mappings, settings such as
sound effects and haptic feedback, and the keep-awake state. These are
saved in `chrome.storage.local` on your device.

Meeting links are not stored. The Meeting Deck operates the controls
of the Microsoft Teams or Google Meet page you already have open
(microphone, camera, leaving the call) in place; it does not save
meeting URLs, titles, participants, or call content. Likewise, page
content is never collected or stored: content scripts only look at
what they need to carry out a deck operation you triggered, such as
the media elements on the page or the meeting control buttons.

One exception is the bookmark action: when you use it, the title and
URL of the active tab are saved as a bookmark in your browser's own
bookmark storage, at your request. That bookmark is managed by the
browser, not by this extension.

### 3. External transmission

None. Nothing is sent to the developer or to any external server.
Operations such as media playback, scrolling, zoom, and meeting
controls are applied to the page already open in your browser.

### 4. Permissions and their purposes

- `sidePanel`: to show the virtual hardware deck in Chrome's side panel.
- `storage`: to save the deck configuration described above in `chrome.storage.local`.
- `tabs`: to work with the active tab (zoom, switching, muting background tabs, closing a tab) and to read its title and URL when you use the bookmark action.
- `scripting` and host permission `<all_urls>`, with content scripts for all pages plus specific ones for Microsoft Teams, Google Meet, and YouTube: to apply the deck operation you triggered (media playback, scrolling, reading-mode adjustments, meeting controls) to the page currently displayed, whatever site it is on. Page content is never collected, stored, or transmitted.
- `bookmarks`: to bookmark the current page when you use the bookmark action.
- `power`: to optionally prevent the screen from sleeping while you use the deck in tablet mode.

### 5. Retention and deletion

The deck configuration remains in `chrome.storage.local`
until you uninstall the extension or clear the browser's extension
data, at which point it is deleted. Bookmarks you created with the
bookmark action remain in the browser until you delete them there.
There is no sync, so nothing is retained elsewhere.

### 6. Disclosure to third parties

None. No data is provided to third parties, because no data leaves your
browser.

### 7. Changes to this policy

If this policy changes, the updated text will be published on this page
with a new last-updated date.

### 8. Contact

Questions about privacy are welcome via
[GitHub Issues](https://github.com/masanori-satake/DeskDeck-Solo/issues).

## 日本語

### 1. 基本方針

開発者はユーザーデータを一切収集しません。DeskDeck-Solo には
テレメトリ、アクセス解析、広告、追跡の仕組みはなく、外部への
ネットワーク通信も行いません。開発者のサーバーも同期機能も
ありません。

### 2. 扱うデータと保存場所

拡張機能が保存するのはデッキ設定だけです。使用中のデッキ、
スロットの状態とスロットへの操作の割り当て、効果音や触覚
フィードバックなどの設定、画面スリープ防止の状態を、お使いの
端末内の `chrome.storage.local` に保存します。

会議リンクは保存しません。Meeting Deck は、すでに開いている
Microsoft Teams や Google Meet のページの操作部品（マイク、
カメラ、退出）をその場で操作するだけで、会議の URL、タイトル、
参加者、通話内容を保存することはありません。ページ内容も収集・
保存しません。コンテンツスクリプトが見るのは、利用者が実行した
デッキ操作に必要なもの（ページ内のメディア要素や会議の操作
ボタンなど）だけです。

例外はブックマーク操作です。これを使うと、表示中タブのタイトルと
URL が、利用者の操作によりブラウザ自身のブックマークに保存
されます。そのブックマークは本拡張機能ではなくブラウザが管理
します。

### 3. 外部送信

ありません。開発者や外部サーバーへ何も送信しません。メディア
再生、スクロール、ズーム、会議操作などは、ブラウザで開いて
いるページに対して適用されます。

### 4. 権限の利用目的

- `sidePanel`: Chrome のサイドパネルに仮想ハードウェアデッキを表示するため。
- `storage`: 上記のデッキ設定を `chrome.storage.local` に保存するため。
- `tabs`: 表示中タブの操作（ズーム、切り替え、背景タブのミュート、タブを閉じる）と、ブックマーク操作時にそのタイトルと URL を読むため。
- `scripting` とホスト権限 `<all_urls>`（全ページ向けコンテンツスクリプトに加え、Microsoft Teams、Google Meet、YouTube 向けの専用スクリプト）: 利用者が実行したデッキ操作（メディア再生、スクロール、閲覧モード調整、会議操作）を、表示中のページがどのサイトであっても適用するため。ページ内容の収集・保存・送信は行いません。
- `bookmarks`: ブックマーク操作で現在のページをブックマークに登録するため。
- `power`: タブレットモードでのデッキ操作中に、任意で画面スリープを防止するため。

### 5. 保持と削除

デッキ設定は、拡張機能をアンインストールするか、ブラウザの
拡張機能データを削除するまで `chrome.storage.local` に
残り、その時点で削除されます。ブックマーク操作で作った
ブックマークは、ブラウザ側で削除するまで残ります。同期はない
ため、他の場所に残るデータはありません。

### 6. 第三者提供

ありません。データがブラウザの外に出ることがないため、第三者に
提供されることもありません。

### 7. ポリシーの変更

本ポリシーを変更する場合は、最終更新日を改めて本ページに
掲載します。

### 8. 問い合わせ

プライバシーに関するご質問は
[GitHub Issues](https://github.com/masanori-satake/DeskDeck-Solo/issues)
へお願いします。
