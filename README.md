# AIコスパ実機検証ラボ

サブスク貧乏を回避して、無料API枠・既存プラン・ローカル環境だけで戦う泥臭い個人開発ログ（Astro製テック検証ブログ）。

## プロジェクト構成

```text
/
├── public/                 # favicon.svg, og-image.svg などの静的アセット
├── src/
│   ├── components/         # Header, Footer, Hero, ArticleCard, EnvBadges, LabSpecs
│   ├── content/logs/       # 検証ログ記事（Markdown）
│   ├── content.config.ts   # Astro Content Collections スキーマ定義
│   ├── layouts/            # Layout.astro, BlogPostLayout.astro
│   ├── pages/              # index.astro, about/index.astro, articles/
│   └── styles/             # global.css
└── astro.config.mjs        # テーブル自動横スクロールラッパー等のMarkdown設定
```

## 開発・ビルドコマンド

```bash
npm run dev     # 開発サーバー起動 (localhost:4325)
npm run build   # 本番ビルド (./dist/ へ出力)
npm run preview # ビルド結果のローカルプレビュー
```

## 新規記事の追加方法

`src/content/logs/<slug>.md` を作成し、フロントマターに `episode`, `title`, `shortTitle`, `description`, `category`, `categoryLabel`, `publishedDate`, `updatedDate`, `readTime`, `env`, `tags`, `summaryPoints` を記述すると、トップページ・記事一覧・個別ページ・関連記事に自動で反映されます。
