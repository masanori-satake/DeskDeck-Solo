# DeskDeck-Solo

[![version](https://img.shields.io/badge/version-0.3.24-blue)](projects/app/manifest.json)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Privacy: 100% Local](https://img.shields.io/badge/Privacy-100%25%20Local-brightgreen)](https://masanori-satake.github.io/DeskDeck-Solo/privacy.html)

<p align="center">
  <strong>Language / 言語:</strong> <a href="#english">English</a> | <a href="#japanese">日本語</a>
</p>

ストア掲載文の正本 / Store listing copy: [store-listing/](store-listing/README.md)（Chrome / Edge）

---

<a id="english"></a>

## English

**DeskDeck-Solo** is a Chrome extension for Chromebook tablet mode: a virtual hardware deck with large, touch-friendly controls, living in Chrome's side panel.

### 💡 Overview

When you detach the keyboard and use a Chromebook as a tablet, web apps can be hard to operate: their controls are small, and a finger tap easily lands in the wrong place. DeskDeck-Solo stays in Chrome's side panel and gives you big knobs, switches, and pads, much like a physical control deck, so common actions are easy to hit with a thumb.

DeskDeck-Solo is not yet published on the Chrome Web Store or Microsoft Edge Add-ons. For now, please install it from source as described below.

### 🔒 The Solo Series' Four Core Policies

1. **Local only**: Everything runs and is stored on your device. The extension never talks to an external server.
2. **Zero tracking**: No analytics, no behaviour tracking, and no advertising trackers.
3. **Plain JavaScript, no build step**: No build tools (Webpack, Vite, Babel, and the like) and no external libraries (React, Vue, jQuery, and the like) — just plain JavaScript, HTML, and CSS.
4. **Settings stay on the device**: Deck settings and control values are kept in the browser's `chrome.storage.local` and are never synced or sent anywhere else.

### 🎛️ Five Preset Decks

1. **Media Deck**: Volume and playback-speed knobs, a jog dial for seeking, play/pause and ±10-second pads, and previous/next video pads.
2. **Meeting Deck**: For Google Meet and Microsoft Teams — microphone mute, a guarded flip switch for the camera (so it does not turn on by mistake), reaction pads, and a leave-call button.
3. **Reader Deck**: Zoom dial, brightness adjustment, high-contrast and reader-view toggles, and scroll navigation pads.
4. **Audio Deck**: Master and main level knobs, a soundboard pad grid, mute, and an EQ reset.
5. **Standard Deck**: Scroll wheel and scroll-speed controls, tab switching / new tab / close tab pads, keep-awake, mute background tabs, and bookmarking the current page.

### 📁 Repository Layout

```text
DeskDeck-Solo/
├── package.json
├── eslint.config.js
├── AGENTS.md
├── LICENSE
├── PRIVACY.md
├── SECURITY.md
├── README.md
├── store-listing/          # Canonical store listing copy (Chrome / Edge)
├── docs/
│   ├── specifications/     # Requirements and design documents
│   ├── legal/              # Privacy-related documents
│   └── user-guide/         # Quickstart guide
├── projects/
│   ├── app/                # The Chrome extension itself
│   │   ├── manifest.json
│   │   ├── _locales/
│   │   ├── icons/
│   │   └── src/            # background / content / lib / options / sidepanel
│   └── web/                # Landing page
└── tests/                  # Unit tests and end-to-end checks (tests/e2e/)
```

### 🚀 Installation and Use

DeskDeck-Solo is not yet on any store, so load it from source:

1. Open `chrome://extensions/` in Chrome.
2. Turn on "Developer mode" in the top right.
3. Click "Load unpacked" and select the `projects/app` folder.
4. Open the side panel and choose `DeskDeck-Solo`; the virtual deck appears there.

### 🛠️ Development and Tests

#### Requirements

- Node.js v20 or later

#### Run the tests

```bash
npm test
npm run test:e2e
```

#### Code quality and formatting checks

```bash
npm run lint
npm run format
```

### 📜 License

Released under the [MIT License](LICENSE).
Copyright (c) 2026 Masanori SATAKE

---

<a id="japanese"></a>

## 日本語

Chromebook のタブレットモード向け Chrome 拡張機能「**DeskDeck-Solo**」です。Chrome のサイドパネル上に、大型でタッチ操作しやすい仮想の外付けハードウェアデッキを再現します。

### 💡 概要

Chromebook をキーボードから切り離してタブレットモードで使うと、Web アプリの操作部品が小さく、指でのタップが誤って別の場所に当たってしまうことがあります。DeskDeck-Solo は Chrome のサイドパネルに常駐し、物理コントローラーのような大型のノブ、スイッチ、パッドを用意します。よく使う操作を、親指で確実に押せるようにするための道具です。

DeskDeck-Solo は現時点で Chrome Web Store / Microsoft Edge Add-ons のいずれにも未公開です。当面は、下記の手順でソースコードから読み込んでお使いください。

### 🔒 Solo シリーズ 4大コアポリシー

1. **完全ローカル動作（Local Only）**: すべての処理とデータの保存は端末内で完結します。外部サーバーへの通信は一切行いません。
2. **トラッキングゼロ（Zero Tracking）**: アクセス解析、ユーザー行動の追跡、広告トラッカーを一切含みません。
3. **ビルド依存なしの素の JavaScript（Pure JavaScript）**: Webpack / Vite / Babel などのビルドツールや、React / Vue / jQuery などの外部ライブラリを使わず、素の JavaScript・HTML・CSS だけで作られています。
4. **設定は端末内だけに保存**: デッキの設定や操作部の値は、ブラウザ内の `chrome.storage.local` に保持され、同期や外部への送信は行われません。

### 🎛️ 5種類のプリセットデッキ

1. **Media Deck**: 音量と再生速度のノブ、シーク用のジョグダイヤル、再生/一時停止と±10秒のパッド、前後の動画へ移るパッド。
2. **Meeting Deck**: Google Meet / Microsoft Teams 向け。マイクのミュート、誤ってオンにならないよう保護カバー付きフリップスイッチで操作するカメラ、リアクションのパッド、会議から離脱するボタン。
3. **Reader Deck**: ズームダイヤル、明るさの調整、ハイコントラストとリーダービューの切り替え、スクロール移動のパッド。
4. **Audio Deck**: マスターとメインのレベル調整ノブ、サウンドボードのパッド、ミュート、イコライザのリセット。
5. **Standard Deck**: スクロールホイールとスクロール速度の調整、タブの切り替え・新規タブ・タブを閉じるパッド、スリープ防止、背景タブのミュート、表示中ページのブックマーク。

### 📁 ディレクトリ構成

```text
DeskDeck-Solo/
├── package.json
├── eslint.config.js
├── AGENTS.md
├── LICENSE
├── PRIVACY.md
├── SECURITY.md
├── README.md
├── store-listing/          # ストア掲載文の正本（Chrome / Edge）
├── docs/
│   ├── specifications/     # 要件・設計ドキュメント
│   ├── legal/              # プライバシー関連ドキュメント
│   └── user-guide/         # クイックスタートガイド
├── projects/
│   ├── app/                # Chrome 拡張機能本体
│   │   ├── manifest.json
│   │   ├── _locales/
│   │   ├── icons/
│   │   └── src/            # background / content / lib / options / sidepanel
│   └── web/                # ランディングページ
└── tests/                  # 単体テストと e2e チェック（tests/e2e/）
```

### 🚀 インストールと使い方

DeskDeck-Solo はまだどのストアにも公開されていないため、ソースコードから読み込みます。

1. Chrome で `chrome://extensions/` を開きます。
2. 画面右上の「デベロッパーモード」を有効にします。
3. 「パッケージ化されていない拡張機能を読み込む」をクリックし、`projects/app` フォルダを選択します。
4. サイドパネルを開いて `DeskDeck-Solo` を選択すると、仮想デッキが表示されます。

### 🛠️ 開発とテスト

#### 必要条件

- Node.js v20 以上

#### テストの実行

```bash
npm test
npm run test:e2e
```

#### コード品質・書式チェック

```bash
npm run lint
npm run format
```

### 📜 ライセンス

[MIT License](LICENSE) で公開しています。
Copyright (c) 2026 Masanori SATAKE
