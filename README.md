# 前橋佑樹｜Official Portfolio（ワイヤーフレーム / MVP）

俳優・前橋佑樹のための、1ページ完結の営業用ポートフォリオ LP。
制作会社・キャスティング担当・広告代理店・舞台関係者が短時間で評価できることを目的とした、
**GitHub Pages で確認できるワイヤーフレーム兼 MVP** です。

> 本ページは **仮素材・仮コピー** で構成されています。実素材が確定したら、本書末尾のチェックリストに沿って差し替えてください。

---

## 技術構成

- 素の **HTML / CSS / JavaScript** のみ。フレームワーク・外部ライブラリ・Web フォントの CDN は不使用。
- 静的サイト。GitHub Pages にそのまま公開可能（`.nojekyll` 同梱）。
- レスポンシブ（PC / タブレット / スマホ）。
- アクセシビリティ配慮：AA 以上のコントラスト、見出し階層（h1 → h2 → h3）、キーボードフォーカス可視、`prefers-reduced-motion` 対応、画像枠は `role="img"` + `aria-label`（実画像化の際は `<img alt>` に置換）。

### デザイン方向性（仮）

「**Screening Dossier（試写室／キャスティング資料）**」。寒色の低彩度グレー＋ディープインクを基調に、
アクセントは単一のティール（＝アクションカラー）。書体は太いゴシック＋等幅で映像クレジット／スペック表の質感。
シグネチャーは「コンタクトシート風ギャラリー」。色・余白・構成は方向性確認用の作り込みであり、確定デザインではありません。

---

## ファイル構成

```text
/
├── index.html              # 本体（1ページ）
├── .nojekyll               # GitHub Pages の Jekyll 処理を無効化
├── README.md               # このファイル
└── assets/
    ├── css/style.css       # スタイル（:root にデザイントークン集約）
    ├── js/main.js          # ナビ／スクロール連動／リビール／フォームのデモ挙動
    ├── images/README.md    # 画像・動画素材の差し替え仕様（受け皿）
    └── downloads/README.md  # profile.pdf 配置先
```

---

## ローカルで確認する

外部依存がないため、`index.html` をブラウザで開くだけでも表示できます。
パス解決を本番同様にしたい場合は簡易サーバ経由を推奨：

```bash
# どれか1つ
python3 -m http.server 8000      # → http://localhost:8000
npx serve .                      # Node がある場合
```

---

## GitHub Pages へ公開する

1. リポジトリにこの一式をそのまま push（ルートに `index.html` がある状態）。
2. GitHub → **Settings → Pages**。
3. **Build and deployment → Source: Deploy from a branch**。
4. **Branch: `main` / Folder: `/ (root)`** を選択して保存。
5. 数十秒〜数分で `https://<ユーザー名>.github.io/<リポジトリ名>/` に公開。

`.nojekyll` を同梱しているため、`assets/` 配下も Jekyll に加工されずそのまま配信されます。

---

## 差し替えチェックリスト（実素材が揃ったら）

仮素材・仮コピーは、本文中で次のスタイルで明示しています。
- 仮コピー＝斜体の `（…）`／仮データ＝等幅の `（…・未確定）`／「後で差し替え」表示の画像・動画枠。

| 区分 | 場所 | 差し替える内容 |
|---|---|---|
| コピー | Hero | キャッチコピー（ポジショニング1文）、対応領域（映像/舞台/CM 等） |
| 画像 | Hero | メインビジュアル（縦長ポートレート）→ `assets/images/` 参照 |
| 動画 | Showreel | 演技リール（YouTube/Vimeo 埋め込み or mp4）＋抜粋クリップ2点 |
| データ | Profile | 生年月日・出身・身長/体重・サイズ・特技・資格・言語・所属 |
| 一覧 | Works | 出演作品（年／媒体／作品・役／備考）の各行 |
| 画像 | Gallery | 宣材6カット（01〜06）→ `assets/images/` 参照 |
| 連絡先 | Contact | 所属・担当・Mail・Tel／SNS リンク（X・Instagram・YouTube） |
| PDF | Contact | `assets/downloads/profile.pdf` を配置しボタンを有効化 |
| OGP | `<head>` | `assets/images/og-default.jpg`／本番 URL 確定後に `<link rel="canonical">` を追加 |
| 表記 | Footer | 著作権表記の名義（現在「前橋佑樹（仮）」）|

### 画像枠を実画像に置き換えるときの注意（アクセシビリティ）

現在の画像枠は `role="img"` + `aria-label="…"` で代替テキストを与えています。
実画像にする際は同等の説明を `<img>` の `alt` に移してください。例：

```html
<!-- before（プレースホルダ枠） -->
<div class="frame frame--portrait" role="img" aria-label="メインビジュアル（縦長ポートレート）。本素材に差し替え予定"> … </div>

<!-- after（実画像） -->
<img class="frame frame--portrait" src="assets/images/hero-portrait.jpg"
     alt="俳優・前橋佑樹のポートレート" width="1200" height="1600" />
```

推奨サイズ・ファイル名・alt 例は `assets/images/README.md` を参照。

---

## このパックとの関係（任意）

本 MVP は静的サイト（GitHub Pages 向け）として独立して動きます。
将来、ビルドパックの本格運用（Next.js + Vercel + 自動化体制）へ移す場合は、
ここで確定したトーン・構成・コピーをそのまま設計入力（TONE_GUIDE / DESIGN_SYSTEM / 正典）に流し込めます。
未確定情報を捏造せずプレースホルダで保持する方針も、パックの「捏造禁止／受け皿準備」に準拠しています。
