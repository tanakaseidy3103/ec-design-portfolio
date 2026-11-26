# Figma に編集可能な Design Layers として取り込む

> **ステータス：** プロジェクト側の取り込み準備は**完了**しています。ただし、Figma への**取り込み自体はまだ行っていません**（準備を行った時点の作業環境に Figma の MCP サーバーが接続されていなかったため）。以下の手順で実際に取り込みを行えます。

## どの Figma の機能を使うか

Figma は、ページを画像ではなく**ライブDOM**として読み取り、**Design Layers**（Figma Design 上で編集できるフレーム・テキスト・ベクター・画像）に変換します。これは Figma Make / Sites のコードコンポーネントである **Code Layers** とは別物で、今回の目的は Design Layers です。

| 方法 | 対応する Figma プラン | 備考 |
| --- | --- | --- |
| **A. Figma のリモート MCP サーバー**（`generate_figma_design`、"code to canvas"） | Starter / Professional / Education / Organization / Enterprise | Claude Code から利用可能。エージェントがページを開いてキャプチャ用スクリプトを読み込み、新規ファイル・既存ファイル・クリップボードのいずれかに送信する |
| **B. Figma の Chrome 拡張機能**（"Turn webpages into editable design layers"） | Professional / Education / Organization / Enterprise | Chrome で URL を開き、画面全体または要素単位でキャプチャする |

参考：[Code to canvas](https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/) ・ [リモートサーバーのインストール](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation) ・ [Turn webpages into editable design layers](https://help.figma.com/hc/en-us/articles/40826832449303-Turn-webpages-into-editable-design-layers)

## プロジェクト側で用意したもの：キャプチャモード `?figma=1`

このモードは URL に `figma=1` を付けたときだけ有効になります。**通常のサイト表示は変わりません。**

| キャプチャ時の問題 | `?figma=1` モードでの対処 |
| --- | --- |
| バナーや商品画像は `<img src="*.svg">` のため、そのままでは**1枚の画像**として取り込まれてしまう | SVG を DOM 内に**インライン展開**し、図形・線・グラデーション・テキストを個別の要素にする |
| メールマガジンは `<iframe>` 内（ページのDOMの外）にある | ページ内に**インラインで描画**し、PNG 画像は対応する元の SVG に差し替える |
| 紙の質感（`feTurbulence`）は Figma に存在せず、黒い四角形になってしまう | キャプチャ時に**のみ**除去 |
| 同じページに複数の SVG が並び、グラデーションの ID が重複する | インスタンスごとに ID に接頭辞を付ける |
| `sticky` / `fixed`、トランジション、トースト通知 | 無効化（スマホの固定購入バーはページ末尾に表示） |
| キャプチャ用スクリプトが URL の `#hash` を書き換える可能性がある | `?page=...` でもページを開けるようにした |
| Cormorant Garamond は初期設定でオールドスタイル数字になる（「IO倍」「I,OOO」のように見える） | SVG 側で `lining-nums` を指定し、承認済みデザインと同じ数字に固定 |

自動チェック：`npm run build && npm run figma:check` で、すべてのキャプチャ用 URL を開き、**ラスター画像や iframe が残っていないこと**を確認します。あわせてベクターとテキストの数を数え、プレビューを `screenshots/figma/` に保存します。

## Figma での構成：ページと URL

`npm run dev` を起動した状態（http://localhost:5173）で使います。一覧はブラウザで **http://localhost:5173/?page=figma** からも開けます。

| Figma のページ | キャプチャ対象 | URL | 幅 | 方法 |
| --- | --- | --- | --- | --- |
| **01 — Home / Brand Identity** | ホーム | `/?figma=1` | 1440 と 390 | 画面全体（幅ごとに1フレーム） |
| **02 — Promotional Banners** | 原寸のバナー3点（1200×480、750×1280、960×300） | `/?page=artboards&set=banners&figma=1` | 1440 | 各 `.artboard__canvas` を *Select element*（バナー1点＝1フレーム） |
| | 作品01のページ | `/?page=banners&figma=1` | 1440 と 390 | 画面全体 |
| **03 — Product Images** | 1200×1200 の画像6点＋600×600 のサムネイル3点 | `/?page=artboards&set=products&figma=1` | 1440 | 各画像を *Select element* |
| | 作品02のページ | `/?page=product-images&figma=1` | 1440 と 390 | 画面全体 |
| **04 — Product Detail Page** | 商品詳細ページ | `/?page=product&figma=1` | 1440 と 390 | 画面全体 |
| **05 — Email Newsletter** | インライン表示のメール | `/?page=newsletter&figma=1` | 1440（PCレイアウト）と 390（スマホレイアウト） | `.mail-inline` を *Select element* |
| | メールのヒーロー画像（原寸） | `/?page=artboards&set=email&figma=1` | 1440 | *Select element* |
| **06 — Design System** | カラー、タイポグラフィ、コンポーネント、グラフィック要素、余白 | `/?page=design-system&figma=1` | 1440（と 390） | 画面全体、またはセクション単位（`data-figma-frame`） |
| | 落款「瑞葉」 | `/?page=artboards&set=brand&figma=1` | 1440 | *Select element* |

### 方法A：Claude Code から Figma MCP を使う（推奨）

1. インストールと認証（初回のみ）：
   ```bash
   claude plugin install figma@claude-plugins-official
   # または: claude mcp add --transport http figma https://mcp.figma.com/mcp
   ```
   Claude Code を再起動し、`/mcp`（または `/plugin`）で **figma** → **Authenticate** を選び、ブラウザでアクセスを許可します。
   *デスクトップ版*サーバー（`http://127.0.0.1:3845/mcp`）の設定が残っている場合は削除してください。キャプチャ機能を持っていません。
2. プロジェクトを起動：`npm run dev`
3. Claude Code に、たとえば次のように依頼します：
   *「http://localhost:5173/?page=artboards&set=banners&figma=1 を新しい Figma ファイルにキャプチャして。アートボードごとに1フレーム、ページ名は 02 — Promotional Banners。」*
   表の各行について、**同じファイル**に対して繰り返します。
4. ブラウザに表示されるキャプチャバーで、ページ全体は **Entire screen**、アートボード単位は **Select element** を選びます。

### 方法B：Chrome 拡張機能を使う

1. **Figma に貼り付ける前に**、フォントをPCにインストールします（下記参照）。
2. 各 URL を Chrome で開きます。390px 幅は DevTools → *Device toolbar* で幅を 390 に設定します。
3. ページを最後までスクロールします（すべての要素の読み込みと展開を確実にするため）。
4. 拡張機能でキャプチャ（画面全体または要素）し、Figma の該当ページに貼り付けます。

## キャプチャの前に

- **フォント**（無料・Google Fonts）：**Shippori Mincho**（500/600/700）、**Cormorant Garamond**（500/600、Italic 500）、**Noto Sans JP**（400/500/700）。インストールしていないと Figma がフォントを置き換え、レイアウトが変わります。
- **カラー変数（任意）**：Figma に CSS 変数と同じ名前（`kinari`、`neri`、`sand`、`haizakura`、`benikaba`、`benitobi`、`kurumi`、`kogecha`）でコレクションを作り、*code syntax* を `var(--kinari)` などに設定します。Figma のドキュメントによると、名前が一致すればキャプチャした色が自動で変数に紐づきます。これは HTML/CSS の色が対象で、**SVG 内の色**は固定の HEX 値のため紐づきません。

## 編集可能になるもの・画像のまま残る可能性があるもの

| 要素 | Figma 上で想定される結果 |
| --- | --- |
| 見出し、本文、価格、ボタン、表、タグ、評価、メールの本文 | **編集可能なテキスト**（実際の HTML） |
| 図形、細罫、アーチ、落款「瑞葉」、ボトル、ツボクサの葉、アイコン | **編集可能なベクター**（インライン SVG） |
| バナーや商品画像内のテキスト（SVG の `<text>`） | テキストレイヤーになる想定。Figma のドキュメントに SVG テキストの変換仕様が明記されていないため、**初回のキャプチャで要確認** |
| **縦書き**テキスト | Figma には縦書きモードがない。SVG 内では1文字ずつ別のテキストにしてあるが、ホームの縦書きタイトル（CSS の `writing-mode`）は回転した状態、または1文字ずつで取り込まれる可能性がある |
| 木漏れ日の影、接地影、反射（*blur* フィルター） | *layer blur* になるか、キャプチャ時に簡略化・ラスター化される可能性がある |
| 紙の質感 | **キャプチャ時は除去**。必要に応じて Figma のノイズ／テクスチャ効果で再現する |
| ラスター画像 | キャプチャモードでは**なし**（`figma:check` で確認済み）。メール配信用の実際の PNG は送信用ファイルに残しており、変更していない |

キャプチャで生成されるのは**コンポーネント化されていないレイヤー**です。Figma は現時点でライブラリへの対応付けを行わないため、コンポーネントやスタイルが必要な場合は取り込み後に Figma 上で作成します。

## ローカルで確認する

```bash
cd ec-design-portfolio
npm install
npm run dev                 # http://localhost:5173
# キャプチャ一覧:             http://localhost:5173/?page=figma
# キャプチャ前のチェック:
npm run build && npm run figma:check
```
