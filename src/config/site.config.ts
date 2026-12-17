// src/config/site.config.ts
// 7サイト対応マルチテーマ・マスター設定ファイル
// DEFAULT_THEME（または環境変数 PUBLIC_SITE_THEME）を切り替えるだけで全体へ反映されます。

export type ThemeId =
  | 'ai-cost-hack-lab'
  | 'car-diy-lab'
  | 'mens-datsumo-lab'
  | 'mobile-comm-lab'
  | 'mobile-setsuyaku-lab'
  | 'offgrid-diy-lab'
  | 'travel-cost-lab';

export type CategoryColor = 'primary' | 'secondary' | 'success' | 'warning';

export interface CategoryConfig {
  slug: string;
  label: string;
  color: CategoryColor;
}

export interface RankingCellValue {
  text: string;
  subtext?: string;
  highlight?: boolean;
  status?: 'check' | 'cross' | 'price';
}

export interface RankingColumn {
  name: string;
  rank?: 1 | 2 | 3;
  price?: string;
}

export interface RankingRow {
  label: string;
  values: RankingCellValue[];
}

export interface RankingTabData {
  id: string;
  label: string;
  tableAriaLabel: string;
  columns: RankingColumn[];
  rows: RankingRow[];
  cta?: {
    label: string;
    href: string;
  };
}

export interface HeroCardData {
  tag: string;
  variant: 'pro' | 'ultra' | 'free';
  priceLabel: string;
  priceValue: string;
  points: string[];
}

export interface SitePreset {
  id: ThemeId;
  siteName: string;
  shortName: string;
  tagline: string;
  description: string;
  domain: string;
  siteUrl: string;
  isDark: boolean;
  themeColor: string;
  ogImage: string;
  contactFormUrl?: string;
  accentColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    stats: Array<{ value: string; label: string }>;
    cards: HeroCardData[];
  };
  categories: CategoryConfig[];
  author: {
    name: string;
    role: string;
    bio: string;
    credentials: string;
    organization: string;
    email?: string;
    location: string;
    established: string;
    mission: string;
  };
  prDisclosure: {
    shortLabel: string;
    bannerText: string;
    footerDisclaimer: string;
  };
  asp: {
    programs: Array<{ name: string; description: string }>;
    defaultRel: string;
  };
  sns: {
    x?: string;
    xHandle?: string;
    youtube?: string;
    github?: string;
    instagram?: string;
    note?: string;
  };
  footerLinks: {
    external: Array<{ href: string; label: string }>;
  };
  ranking: {
    title: string;
    subtitle: string;
    tabs: RankingTabData[];
  };
}

/**
 * ここを切り替えるだけで7サイト分のテーマ・文言・設定が全体に反映されます。
 * ビルド時環境変数 PUBLIC_SITE_THEME による上書きにも対応しています。
 */
export const DEFAULT_THEME: ThemeId = 'mobile-comm-lab';

export const SITE_PRESETS: Record<ThemeId, SitePreset> = {
  'ai-cost-hack-lab': {
    id: 'ai-cost-hack-lab',
    siteName: 'AIコスパ実機検証ラボ',
    shortName: 'AIコスパラボ',
    tagline: '実機ベンチマークと従量課金シミュレーションで暴く、AIツールの本当の実力',
    description:
      '生成AIプラン（Gemini / Claude / ChatGPT）、ローカルLLM、API従量課金のコスト対効果を実機・実測データで検証するテック比較メディア。',
    domain: 'ai-cost-hack-lab.example.com',
    siteUrl: 'https://ai-cost-hack-lab.example.com',
    isDark: true,
    themeColor: '#06b6d4',
    ogImage: '/og-image.svg',
    accentColors: {
      primary: '#06b6d4',
      secondary: '#22d3ee',
      accent: '#38bdf8',
    },
    hero: {
      badge: '実機ベンチマーク検証中',
      titleLine1: 'AI課金とAPIコストを',
      titleHighlight: '実測データで最適化',
      subtitle:
        'Google AI Pro・Ultra・無料版の違いから、API無料枠・トークン単価・ローカルLLMまで。実際の請求明細とベンチマークで「本当に元が取れるAI環境」を検証します。',
      primaryCta: { label: 'プラン比較を見る', href: '/articles/gemini-plans-comparison/' },
      secondaryCta: { label: '全検証記事一覧', href: '/articles/' },
      stats: [
        { value: '実機', label: 'API・課金ログ検証' },
        { value: '3層', label: '無料〜Ultra網羅' },
        { value: '¥0〜', label: '無料枠ハック解説' },
        { value: 'PR明記', label: 'ステマ規制完全準拠' },
      ],
      cards: [
        {
          tag: 'Google AI Pro',
          variant: 'pro',
          priceLabel: '月額',
          priceValue: '¥2,900',
          points: ['Gemini 2.5 Pro', '200万トークン', 'Workspace連携'],
        },
        {
          tag: 'Google AI Ultra',
          variant: 'ultra',
          priceLabel: '月額',
          priceValue: '¥4,980',
          points: ['最上位モデル優先', 'Veo 2動画生成', '大容量NotebookLM'],
        },
        {
          tag: '無料版 + API枠',
          variant: 'free',
          priceLabel: '月額',
          priceValue: '¥0',
          points: ['Gemini Flash系', 'AI Studio無料枠', 'まずはコスパ検証'],
        },
      ],
    },
    categories: [
      { slug: 'plans', label: 'プラン比較', color: 'primary' },
      { slug: 'api', label: 'API・コスト最適化', color: 'secondary' },
      { slug: 'notebooklm', label: '情報整理・学習', color: 'success' },
      { slug: 'coding', label: 'AI開発ツール比較', color: 'warning' },
    ],
    author: {
      name: 'K. Takahashi（実機検証エンジニア）',
      role: 'フルスタック開発者 / AI課金オプティマイザー',
      bio: '複数社のWebシステム開発・MLOps基盤運用に携わりながら、主要LLMのAPI単価・レイテンシ・コーディング精度を自腹契約で実測検証しています。',
      credentials: 'AWS / Google Cloud 実務運用経験・月間数千万トークン処理のAPI設計実績',
      organization: 'AIコスパ実機検証ラボ編集部',
      email: 'contact@ai-cost-hack-lab.example.com',
      location: '日本国内（請求時に開示）',
      established: '2025年1月',
      mission: '「月額課金とAPIコストのブラックボックスを、実測ログで透明化する」',
    },
    prDisclosure: {
      shortLabel: 'PR・アフィリエイト広告を含みます',
      bannerText: '本記事にはアフィリエイト広告・プロモーション（PR）リンクが含まれる場合がありますが、検証順位・評価は実測データに基づき中立に決定しています。',
      footerDisclaimer:
        '当サイトは各AIベンダーの公式サイトではありません。料金・API仕様は頻繁に改定されるため、契約前に必ず公式ドキュメントをご確認ください。',
    },
    asp: {
      programs: [
        { name: 'クラウド・AI開発SaaS公式パートナー', description: 'Google Cloud / Vercel / Cloudflare 等の技術基盤サービス' },
        { name: 'Amazonアソシエイト・書籍', description: '検証用GPU・ローカルLLM機材・技術書' },
        { name: '国内主要ASP（A8.net / もしも / バリューコマース）', description: 'オンラインプログラミング講座・ビジネスSaaS' },
      ],
      defaultRel: 'noopener noreferrer sponsored',
    },
    sns: {
      x: 'https://x.com/aicosthacklab',
      xHandle: '@aicosthacklab',
      github: 'https://github.com/ai-cost-hack-lab',
      youtube: 'https://youtube.com/@aicosthacklab',
    },
    footerLinks: {
      external: [
        { href: 'https://ai.google.dev/', label: 'Google AI for Developers' },
        { href: 'https://aistudio.google.com/', label: 'Google AI Studio' },
        { href: 'https://notebooklm.google.com/', label: 'NotebookLM' },
      ],
    },
    ranking: {
      title: 'おすすめ比較ランキング',
      subtitle: '用途・予算・機能で選ぶ、あなたに最適なAIプランが一目でわかる実測比較表',
      tabs: [
        {
          id: 'overall',
          label: '総合おすすめ',
          tableAriaLabel: '総合おすすめプラン比較',
          columns: [
            { name: 'Google AI Ultra', rank: 1, price: '¥4,980/月' },
            { name: 'Google AI Pro', rank: 2, price: '¥2,900/月' },
            { name: '無料版', rank: 3, price: '¥0/月' },
          ],
          rows: [
            {
              label: '月額料金',
              values: [
                { text: '¥4,980', status: 'price' },
                { text: '¥2,900', status: 'price' },
                { text: '¥0', status: 'price' },
              ],
            },
            {
              label: '利用可能モデル',
              values: [
                { text: 'Gemini 2.5 Pro / Ultra', subtext: '最新・最高性能' },
                { text: 'Gemini 2.5 Pro', subtext: '高性能バランス型' },
                { text: 'Gemini 2.0 Flash', subtext: '軽量・高速' },
              ],
            },
            {
              label: 'コンテキスト窓',
              values: [{ text: '200万トークン' }, { text: '200万トークン' }, { text: '100万トークン' }],
            },
            {
              label: 'Googleアプリ連携',
              values: [
                { text: 'Gmail, Drive, Docs, Sheets, YouTube, Maps', status: 'check', highlight: true },
                { text: 'Gmail, Drive, Docs, Sheets', status: 'check', highlight: true },
                { text: '連携なし', status: 'cross' },
              ],
            },
            {
              label: '動画生成 (Veo 2)',
              values: [
                { text: '利用可能', status: 'check' },
                { text: '非対応', status: 'cross' },
                { text: '非対応', status: 'cross' },
              ],
            },
            {
              label: 'NotebookLM Plus',
              values: [
                { text: '含まれる', status: 'check' },
                { text: '含まれる', status: 'check' },
                { text: '無料版のみ', status: 'cross' },
              ],
            },
            {
              label: 'API利用 (AI Studio)',
              values: [
                { text: '高クォータ', status: 'check' },
                { text: '標準クォータ', status: 'check' },
                { text: '無料枠あり', status: 'check' },
              ],
            },
            {
              label: 'こんな人におすすめ',
              values: [
                { text: 'プロクリエイター・重度開発者' },
                { text: 'ビジネス利用・ライター' },
                { text: 'まず試したい人・学生' },
              ],
            },
          ],
          cta: { label: '詳細な比較記事を読む', href: '/articles/gemini-plans-comparison/' },
        },
        {
          id: 'developer',
          label: '開発者向け',
          tableAriaLabel: '開発者向けプラン比較',
          columns: [
            { name: 'Google AI Ultra', price: '¥4,980/月' },
            { name: 'Google AI Pro', price: '¥2,900/月' },
            { name: '無料版 + AI Studio', price: '¥0 (+従量)' },
          ],
          rows: [
            {
              label: '月額料金',
              values: [
                { text: '¥4,980', status: 'price' },
                { text: '¥2,900', status: 'price' },
                { text: '¥0 (+従量課金)', status: 'price' },
              ],
            },
            {
              label: 'APIアクセス (AI Studio)',
              values: [
                { text: '最高優先度・大クォータ', status: 'check' },
                { text: '標準優先度', status: 'check' },
                { text: '無料枠: 1,500 req/日', status: 'check' },
              ],
            },
            {
              label: 'Function Calling / JSON',
              values: [
                { text: '完全対応', status: 'check' },
                { text: '完全対応', status: 'check' },
                { text: '無料枠内で対応', status: 'check' },
              ],
            },
            {
              label: 'Vertex AI 連携',
              values: [
                { text: 'エンタープライズ機能', status: 'check' },
                { text: '別契約必要', status: 'cross' },
                { text: '別契約必要', status: 'cross' },
              ],
            },
            {
              label: 'おすすめ判定',
              values: [
                { text: '本番運用・大規模開発', highlight: true },
                { text: '中小規模開発・プロトタイプ' },
                { text: '学習・実験・小規模アプリ' },
              ],
            },
          ],
          cta: { label: 'API無料枠の詳細ガイド', href: '/articles/gemini-api-free-tier/' },
        },
        {
          id: 'creator',
          label: 'クリエイター向け',
          tableAriaLabel: 'クリエイター向けプラン比較',
          columns: [
            { name: 'Google AI Ultra', price: '¥4,980/月' },
            { name: 'Google AI Pro', price: '¥2,900/月' },
            { name: '無料版', price: '¥0/月' },
          ],
          rows: [
            {
              label: '月額料金',
              values: [
                { text: '¥4,980', status: 'price' },
                { text: '¥2,900', status: 'price' },
                { text: '¥0', status: 'price' },
              ],
            },
            {
              label: '動画生成 (Veo 2)',
              values: [
                { text: '高品質・商用利用可', status: 'check', highlight: true },
                { text: '非対応', status: 'cross' },
                { text: '非対応', status: 'cross' },
              ],
            },
            {
              label: '画像生成 (Imagen 3)',
              values: [
                { text: '最高品質・無制限', status: 'check', highlight: true },
                { text: '基本品質・制限あり', status: 'check' },
                { text: '非対応', status: 'cross' },
              ],
            },
            {
              label: 'おすすめ判定',
              values: [
                { text: '動画・画像クリエイター', highlight: true },
                { text: 'ライター・ブロガー' },
                { text: 'テキスト中心・お試し' },
              ],
            },
          ],
          cta: { label: 'クリエイター向け詳細比較', href: '/articles/gemini-plans-comparison/' },
        },
        {
          id: 'student',
          label: '学生・学習向け',
          tableAriaLabel: '学生・学習向けプラン比較',
          columns: [
            { name: 'Google AI Ultra', price: '¥4,980/月' },
            { name: 'Google AI Pro', price: '¥2,900/月' },
            { name: '無料版 + NotebookLM', price: '¥0/月' },
          ],
          rows: [
            {
              label: '月額料金',
              values: [
                { text: '¥4,980', status: 'price' },
                { text: '¥2,900', status: 'price' },
                { text: '¥0', status: 'price' },
              ],
            },
            {
              label: 'NotebookLM 活用',
              values: [
                { text: 'Plus: 音声概要・大容量', status: 'check', highlight: true },
                { text: 'Plus: 基本機能', status: 'check' },
                { text: '無料版: 基本機能のみ', status: 'check' },
              ],
            },
            {
              label: '予算対効果',
              values: [
                { text: '高コストだが最高性能' },
                { text: 'バランス良好' },
                { text: 'コスパ最高・まずはここから', highlight: true },
              ],
            },
          ],
          cta: { label: 'NotebookLM学習活用術', href: '/articles/notebooklm-workflow/' },
        },
      ],
    },
  },

  'car-diy-lab': {
    id: 'car-diy-lab',
    siteName: '4気筒変態名車と DIY維持費ハックラボ',
    shortName: '4気筒DIYガレージ',
    tagline: '高回転NA・ターボの4気筒名車を、DIY整備と消耗品ハックで維持し続ける実録ガレージ',
    description:
      '維持費がかさみやすい4気筒ネオクラシック・スポーツカーのDIY整備手順、純正互換パーツ比較、任意保険・車検のコスト削減実録を公開。',
    domain: 'car-diy-lab.example.com',
    siteUrl: 'https://car-diy-lab.example.com',
    isDark: true,
    themeColor: '#f97316',
    ogImage: '/og-image.svg',
    accentColors: {
      primary: '#f97316',
      secondary: '#fb923c',
      accent: '#f59e0b',
    },
    hero: {
      badge: 'ガレージ実測ログ公開中',
      titleLine1: '4気筒名車の維持費を',
      titleHighlight: 'DIYで半額ハック',
      subtitle:
        'ディーラー見積もりに怯えない。純正品番から導くOEM互換パーツ、週末ジャッキアップで完結する消耗品交換、車検・保険の見直し実録を全公開。',
      primaryCta: { label: '維持費ハック実録を見る', href: '/articles/sample-mdx-showcase/' },
      secondaryCta: { label: '整備・検証記事一覧', href: '/articles/' },
      stats: [
        { value: '12万km+', label: '実走テスト距離' },
        { value: '-54%', label: '年間維持費削減実績' },
        { value: '全品番', label: 'OEM互換リスト公開' },
        { value: '実測', label: 'トルク・燃費ログ' },
      ],
      cards: [
        {
          tag: '足回り・ブレーキDIY',
          variant: 'pro',
          priceLabel: '工賃節約',
          priceValue: '¥38,000',
          points: ['パッド＆ローター交換', '適正トルク管理', '純正OEM品活用'],
        },
        {
          tag: '油脂類・電装リフレッシュ',
          variant: 'ultra',
          priceLabel: '年額差',
          priceValue: '¥64,000',
          points: ['ペール缶オイル交換', 'イグニッションコイル', 'OBD2診断機運用'],
        },
        {
          tag: '車検・自動車保険最適化',
          variant: 'free',
          priceLabel: '固定費',
          priceValue: '-35%',
          points: ['ユーザー車検手順', '一括見積もり比較', '車両保険見直し'],
        },
      ],
    },
    categories: [
      { slug: 'maintenance', label: 'DIY整備ログ', color: 'primary' },
      { slug: 'parts', label: 'OEM互換パーツ比較', color: 'warning' },
      { slug: 'cost', label: '維持費・車検ハック', color: 'success' },
      { slug: 'tools', label: '工具・診断機レビュー', color: 'secondary' },
    ],
    author: {
      name: 'ガレージ管理人（4気筒マニア）',
      role: 'サンデーメカニック / ネオクラ維持費研究家',
      bio: 'B16B・4A-G・K20A・EJ20等の4気筒名車を乗り継ぎ、青空駐車場＋馬ジャッキ環境でのDIYメンテナンスと維持費削減を10年以上実践。',
      credentials: '二級整備士相当のDIY設備運用・年間走行1.5万kmのリアル維持費帳簿公開',
      organization: '4気筒変態名車とDIY維持費ハックラボ',
      email: 'garage@car-diy-lab.example.com',
      location: '日本国内（請求時に開示）',
      established: '2025年1月',
      mission: '「維持費を理由に、好きな4気筒名車を手放さないための現実解を届ける」',
    },
    prDisclosure: {
      shortLabel: 'PR・広告リンクを含む場合があります',
      bannerText: '本記事にはパーツショップ・自動車保険一括見積もり等のアフィリエイト広告（PR）が含まれます。作業は自己責任・安全第一で実施してください。',
      footerDisclaimer:
        'DIY整備は手順を誤ると重大な事故につながります。ジャッキアップ時のリジッドラック使用・規定トルク厳守など安全対策を必ず行ってください。',
    },
    asp: {
      programs: [
        { name: 'EC・カー用品（Amazon / 楽天 / モノタロウ）', description: '純正互換パーツ・工具・油脂類' },
        { name: '自動車保険・車検・買取比較ASP', description: 'A8.net / アクセストレード / バリューコマース' },
      ],
      defaultRel: 'noopener noreferrer sponsored',
    },
    sns: {
      x: 'https://x.com/cardiy_lab',
      xHandle: '@cardiy_lab',
      youtube: 'https://youtube.com/@cardiy_lab',
      instagram: 'https://instagram.com/cardiy_lab',
    },
    footerLinks: {
      external: [
        { href: 'https://www.mlit.go.jp/', label: '国土交通省（自動車検査情報）' },
        { href: 'https://www.naltec.go.jp/', label: '自動車技術総合機構' },
      ],
    },
    ranking: {
      title: '維持費削減インパクト別・DIYメニュー比較',
      subtitle: '難易度・必要工具・年間削減額から選ぶ、最初に着手すべき維持費ハック',
      tabs: [
        {
          id: 'diy-cost',
          label: 'コスパ重視メニュー',
          tableAriaLabel: 'DIYメンテナンスコスパ比較',
          columns: [
            { name: 'ペール缶オイル交換', rank: 1, price: '年¥18,000減' },
            { name: 'ユーザー車検', rank: 2, price: '回¥45,000減' },
            { name: 'ブレーキ一式DIY', rank: 3, price: '回¥32,000減' },
          ],
          rows: [
            {
              label: '1回あたり削減額',
              values: [
                { text: '¥4,500〜', status: 'price' },
                { text: '¥45,000〜', status: 'price' },
                { text: '¥32,000〜', status: 'price' },
              ],
            },
            {
              label: '必要初期工具費',
              values: [{ text: '約¥12,000' }, { text: '¥0（予約のみ）' }, { text: '約¥18,000' }],
            },
            {
              label: '保安部品リスク',
              values: [
                { text: '低（ドレン確認必須）', highlight: true },
                { text: '事前点検で回避可' },
                { text: '高（手順厳守）' },
              ],
            },
            {
              label: '所要時間目安',
              values: [{ text: '45分' }, { text: '半日' }, { text: '2〜3時間' }],
            },
          ],
          cta: { label: '維持費ビフォーアフター実例を見る', href: '/articles/sample-mdx-showcase/' },
        },
        {
          id: 'obd2',
          label: '診断機・ツール比較',
          tableAriaLabel: 'OBD2診断機比較',
          columns: [
            { name: '双方向対応タブレット型', rank: 1, price: '¥42,000' },
            { name: 'Bluetoothドングル+アプリ', rank: 2, price: '¥4,800' },
            { name: '簡易コードリーダー', rank: 3, price: '¥3,200' },
          ],
          rows: [
            {
              label: '本体価格目安',
              values: [
                { text: '¥42,000', status: 'price' },
                { text: '¥4,800', status: 'price' },
                { text: '¥3,200', status: 'price' },
              ],
            },
            {
              label: 'ABS/エアバッグ読取',
              values: [
                { text: '対応', status: 'check', highlight: true },
                { text: '車種により限定', status: 'cross' },
                { text: 'エンジン系のみ', status: 'cross' },
              ],
            },
            {
              label: 'アクティブテスト',
              values: [
                { text: '対応', status: 'check' },
                { text: '非対応', status: 'cross' },
                { text: '非対応', status: 'cross' },
              ],
            },
          ],
          cta: { label: '検証記事一覧へ', href: '/articles/' },
        },
      ],
    },
  },

  'mens-datsumo-lab': {
    id: 'mens-datsumo-lab',
    siteName: '15年戦士のメンズ脱毛＆ムダ毛ケア検証ラボ',
    shortName: 'メンズ脱毛検証ラボ',
    tagline: 'ヒゲ・VIO・全身まで15年かけて自腹体験したリアル経過と総額コスパ比較',
    description:
      '医療レーザー（熱破壊式・蓄熱式）、ニードル脱毛、家庭用光美容器を15年にわたり実体験。痛み・回数・総額費用・解約条件まで包み隠さず検証します。',
    domain: 'mens-datsumo-lab.example.com',
    siteUrl: 'https://mens-datsumo-lab.example.com',
    isDark: false,
    themeColor: '#1e3a8a',
    ogImage: '/og-image.svg',
    accentColors: {
      primary: '#1e3a8a',
      secondary: '#0ea5e9',
      accent: '#38bdf8',
    },
    hero: {
      badge: '15年自腹検証レポート',
      titleLine1: 'メンズ脱毛の総額と痛みを',
      titleHighlight: '15年実体験で丸裸に',
      subtitle:
        '「6回で終わる」は本当か？医療レーザー・ニードル・家庭用脱毛器を15年使い倒した実体験から、後悔しないクリニック選びと追加照射コストの真実を解説します。',
      primaryCta: { label: '医療脱毛リアル比較を見る', href: '/articles/sample-mdx-showcase/' },
      secondaryCta: { label: '検証レポート一覧', href: '/articles/' },
      stats: [
        { value: '15年', label: '通院・セルフケア歴' },
        { value: '4種類', label: 'レーザー方式実体験' },
        { value: '総額公開', label: '麻酔・シェービング込' },
        { value: '経過写真', label: '照射後タイムライン' },
      ],
      cards: [
        {
          tag: '医療ヒゲ脱毛（熱破壊式）',
          variant: 'pro',
          priceLabel: '目安総額',
          priceValue: '¥68,000〜',
          points: ['ヤグ/アレキ照射', '剛毛に高い反応', '10〜15回で青ヒゲ解消'],
        },
        {
          tag: 'VIO・全身医療脱毛',
          variant: 'ultra',
          priceLabel: '5回目安',
          priceValue: '¥198,000〜',
          points: ['麻酔代込み確認必須', '前払いリスク回避', '都度払い推奨'],
        },
        {
          tag: '家庭用IPL光美容器',
          variant: 'free',
          priceLabel: '本体価格',
          priceValue: '¥45,000〜',
          points: ['体毛の減毛に有効', '濃いヒゲは力不足', '維持ケアに最適'],
        },
      ],
    },
    categories: [
      { slug: 'medical', label: '医療レーザー検証', color: 'primary' },
      { slug: 'home-care', label: '家庭用脱毛器レビュー', color: 'secondary' },
      { slug: 'cost', label: '料金・都度払い比較', color: 'success' },
      { slug: 'trouble', label: '肌トラブル・注意点', color: 'warning' },
    ],
    author: {
      name: '15年戦士タクミ',
      role: 'メンズ脱毛・スキンケア実体験レビュアー',
      bio: '20代前半のニードル脱毛から最新の熱破壊式ジェントルマックスプロ、家庭用IPL美容器まで15年間自腹で体験。倒産リスクを避ける都度払い派。',
      credentials: '複数クリニック通院・総照射回数80回以上の実体験データベース保有',
      organization: '15年戦士のメンズ脱毛＆ムダ毛ケア検証ラボ',
      email: 'info@mens-datsumo-lab.example.com',
      location: '日本国内（請求時に開示）',
      established: '2025年1月',
      mission: '「誇大広告に惑わされず、回数・痛み・総額に納得して通える判断基準を提供する」',
    },
    prDisclosure: {
      shortLabel: 'PR・クリニック提携広告を含みます',
      bannerText: '当サイトはアフィリエイト広告（PR）を掲載していますが、効果・回数・総額の記載は筆者の実体験および公開契約条件に基づいています。',
      footerDisclaimer:
        '医療脱毛の効果・痛み・必要な回数は毛質や肌質により個人差があります。施術の適応可否は必ず医師の診察にてご確認ください。',
    },
    asp: {
      programs: [
        { name: '主要ASP（A8.net / afb / アクセストレード）', description: '医療脱毛クリニック・家庭用脱毛器公式' },
        { name: 'Amazonアソシエイト・楽天', description: 'シェーバー・保湿スキンケア用品' },
      ],
      defaultRel: 'noopener noreferrer sponsored',
    },
    sns: {
      x: 'https://x.com/mens_datsumo15',
      xHandle: '@mens_datsumo15',
      note: 'https://note.com/mens_datsumo15',
    },
    footerLinks: {
      external: [
        { href: 'https://www.mhlw.go.jp/', label: '厚生労働省（医療広告ガイドライン）' },
        { href: 'https://www.kokusen.go.jp/', label: '国民生活センター（脱毛トラブル注意喚起）' },
      ],
    },
    ranking: {
      title: '目的別・脱毛方式の実測比較',
      subtitle: '痛み・抜け感・総額コストのリアルなバランスを方式別に整理',
      tabs: [
        {
          id: 'hige',
          label: 'ヒゲ脱毛比較',
          tableAriaLabel: 'ヒゲ脱毛方式別比較',
          columns: [
            { name: '熱破壊式（ヤグ/アレキ）', rank: 1, price: '¥68,000〜' },
            { name: '蓄熱式（SHR系）', rank: 2, price: '¥55,000〜' },
            { name: '家庭用光美容器', rank: 3, price: '¥45,000〜' },
          ],
          rows: [
            {
              label: '濃いヒゲへの反応',
              values: [
                { text: '非常に高い（ポロ期明確）', status: 'check', highlight: true },
                { text: '標準的（回数がかかりやすい）', status: 'check' },
                { text: '弱い（維持・減毛レベル）', status: 'cross' },
              ],
            },
            {
              label: '痛みの強さ',
              values: [
                { text: '強い（麻酔併用推奨）' },
                { text: '中程度（じんわり熱い）', highlight: true },
                { text: '弱い〜中' },
              ],
            },
            {
              label: '青ヒゲ解消目安回数',
              values: [{ text: '10〜15回' }, { text: '12〜18回' }, { text: '完了は困難' }],
            },
            {
              label: 'おすすめ支払い方法',
              values: [
                { text: '都度払いまたは5回単位', highlight: true },
                { text: '都度払い推奨' },
                { text: '買い切り' },
              ],
            },
          ],
          cta: { label: '実測検証レポートを読む', href: '/articles/sample-mdx-showcase/' },
        },
        {
          id: 'body',
          label: '体毛・VIO比較',
          tableAriaLabel: '体毛・VIO脱毛比較',
          columns: [
            { name: '医療レーザー都度払い', rank: 1, price: '1回¥25,000〜' },
            { name: '家庭用ハイパワーIPL', rank: 2, price: '¥45,000〜' },
            { name: 'サロン光脱毛', rank: 3, price: '回数制' },
          ],
          rows: [
            {
              label: '永久減毛期待値',
              values: [
                { text: '高い（医療機関）', status: 'check', highlight: true },
                { text: '継続照射で維持', status: 'check' },
                { text: '一時的減毛', status: 'cross' },
              ],
            },
            {
              label: '倒産リスク耐性',
              values: [
                { text: '都度払いならゼロ', highlight: true },
                { text: '手元に機器が残る', highlight: true },
                { text: '高額ローンは要注意' },
              ],
            },
          ],
          cta: { label: '検証記事一覧を見る', href: '/articles/' },
        },
      ],
    },
  },

  'mobile-comm-lab': {
    id: 'mobile-comm-lab',
    siteName: '車内＆移動中モバイル通信検証ラボ',
    shortName: 'モバイル通信ラボ',
    tagline: '高速道路・幹線道路・移動中の実測データで検証する、途切れにくい車内Wi-FiとデュアルSIM活用ガイド',
    description:
      '車載Wi-Fi、楽天モバイル・povo・ドコモ系SIMなどの移動中スループット計測と圏外・パケ詰まり対策を検証する情報メディア。',
    domain: 'mobile-comm-lab.pages.dev',
    siteUrl: 'https://mobile-comm-lab.pages.dev',
    // Googleフォーム公開URL（例: https://docs.google.com/forms/d/e/XXXXX/viewform）をここへ差し込む
    contactFormUrl: '',
    isDark: false,
    themeColor: '#334155',
    ogImage: '/og-image.svg',
    accentColors: {
      primary: '#334155',
      secondary: '#2563eb',
      accent: '#0ea5e9',
    },
    hero: {
      badge: '実走スピードテスト公開',
      titleLine1: '移動中も途切れにくい通信環境を',
      titleHighlight: '実測ログで検証',
      subtitle:
        '車載ディスプレイオーディオ、後席タブレット、車中泊リモートワーク。キャリア別の「基地局切り替え」「地下・山間部」のリアルな挙動を実走テストします。',
      primaryCta: { label: '車内Wi-Fi構築実録を見る', href: '/articles/nc03-rakuten-car-wifi-setup/' },
      secondaryCta: { label: '全検証データ一覧', href: '/articles/' },
      stats: [
        { value: 'Wi-Fi 7', label: 'NC03実機検証' },
        { value: 'デュアルSIM', label: '冗長・切替検証' },
        { value: '実測ログ', label: '都心〜山間部計測' },
        { value: '¥290〜', label: '予備eSIM構成例' },
      ],
      cards: [
        {
          tag: '車載Wi-Fi + 楽天無制限',
          variant: 'pro',
          priceLabel: '月額',
          priceValue: '¥3,278',
          points: ['データ無制限プラン対応', '複数端末の同時接続', 'USB-PD給電で車載運用'],
        },
        {
          tag: 'povo 2.0 24時間使い放題',
          variant: 'ultra',
          priceLabel: '1回',
          priceValue: '¥330',
          points: ['遠出の日だけトッピング', 'au回線の広いエリア', '基本料¥0〜（※180日1課金要）'],
        },
        {
          tag: 'デュアルSIM冗長構成',
          variant: 'free',
          priceLabel: '切替目安',
          priceValue: '数秒〜',
          points: ['ドコモ系×楽天回線の併用', '山間部・地下の圏外対策', '通信断リスクの軽減'],
        },
      ],
    },
    categories: [
      { slug: 'car-wifi', label: '車載Wi-Fi・ルーター', color: 'primary' },
      { slug: 'dual-sim', label: 'デュアルSIM構成', color: 'success' },
      { slug: 'remote-vpn', label: 'リモート開発・VPN', color: 'secondary' },
    ],
    author: {
      name: 'モビリティ通信研究員 S.M.',
      role: 'ネットワークエンジニア / 車中泊ノマド',
      bio: '全国を車で移動しながらオンライン会議をこなす中で、カタログスペックではない「移動時のハンドオーバー安定性・実効速度」を計測機器で記録中。',
      credentials: '移動体通信・モバイルルーターの実機検証および車載電源・熱対策テストを継続実施',
      organization: '車内＆移動中モバイル通信検証ラボ',
      location: '日本国内（請求時に開示）',
      established: '2025年1月',
      mission: '「移動中の通信ストレスを軽減する、再現性の高い通信環境設計を届ける」',
    },
    prDisclosure: {
      shortLabel: 'PR・アフィリエイト広告を含みます',
      bannerText:
        '当サイト・本記事にはアフィリエイト広告・プロモーション（PR）リンクが含まれます。掲載している料金プラン・通信速度・キャンペーン条件は執筆・検証時点の情報であり、エリアや時間帯・改定により変動します。最新情報は必ず各公式サイトをご確認ください。',
      footerDisclaimer:
        '【PR】当サイトはアフィリエイト広告を利用しています。掲載している料金プラン・通信速度・キャンペーン条件・対応エリア等は執筆・検証時点のものであり、予告なく変更される場合があります。お申し込み・ご契約前に、最新情報を必ず各公式サイトにてご確認ください。通信速度はエリア・混雑時間帯・端末の対応バンド・車両や建物の遮蔽環境により変動します。',
    },
    asp: {
      programs: [
        { name: 'キャリア・格安SIM提携（バリューコマース / A8.net）', description: '楽天モバイル / povo / mineo / IIJmio 等' },
        { name: 'Amazonアソシエイト・楽天', description: '車載用SIMフリールーター・バッテリーレス端末・電源ケーブル' },
      ],
      defaultRel: 'noopener noreferrer sponsored',
    },
    sns: {},
    footerLinks: {
      external: [
        { href: 'https://www.soumu.go.jp/', label: '総務省（電波利用・エリア情報）' },
        { href: 'https://network.mobile.rakuten.co.jp/', label: '楽天モバイル 公式' },
        { href: 'https://povo.jp/', label: 'povo2.0 公式' },
      ],
    },
    ranking: {
      title: '移動シーン別・通信構成比較',
      subtitle: '高速道路・新幹線・キャンプ場など用途別に最適な回線・ルーター組み合わせを比較',
      tabs: [
        {
          id: 'car',
          label: '車載メイン利用',
          tableAriaLabel: '車載通信プラン比較',
          columns: [
            { name: 'SIMフリールーター + 楽天', rank: 1, price: '¥3,278/月' },
            { name: 'povo 2.0 + 使い放題', rank: 2, price: '¥330/回' },
            { name: 'メーカー純正車載Wi-Fi', rank: 3, price: '¥1,100〜/月' },
          ],
          rows: [
            {
              label: '月額維持コスト',
              values: [
                { text: '¥1,078〜¥3,278', status: 'price' },
                { text: '基本料¥0（180日1課金要）', status: 'price' },
                { text: '¥1,100〜（+年契約等）', status: 'price' },
              ],
            },
            {
              label: '車外持ち出し',
              values: [
                { text: '可能', status: 'check', highlight: true },
                { text: 'スマホ併用で可能', status: 'check' },
                { text: '車内限定', status: 'cross' },
              ],
            },
            {
              label: '山間部・トンネル耐性',
              values: [
                { text: 'プラチナバンド順次拡大中' },
                { text: 'au回線で高い安定性', highlight: true },
                { text: 'キャリア依存（docomo等）' },
              ],
            },
          ],
          cta: { label: '車内Wi-Fi実測記事を読む', href: '/articles/nc03-rakuten-car-wifi-setup/' },
        },
        {
          id: 'backup',
          label: '予備回線（デュアルSIM）',
          tableAriaLabel: '予備回線比較',
          columns: [
            { name: 'povo 2.0', rank: 1, price: '¥0〜' },
            { name: 'IIJmio eSIM', rank: 2, price: '¥440〜' },
            { name: '日本通信 合理的シンプル', rank: 3, price: '¥290〜' },
          ],
          rows: [
            {
              label: '最低維持費',
              values: [
                { text: '基本料¥0（180日1課金要）', status: 'price', highlight: true },
                { text: '¥440/月 (2GB)', status: 'price' },
                { text: '¥290/月 (1GB)', status: 'price' },
              ],
            },
            {
              label: '回線種別',
              values: [{ text: 'au' }, { text: 'docomo / au' }, { text: 'docomo' }],
            },
          ],
          cta: { label: 'デュアルSIM検証記事を読む', href: '/articles/rakuten-sub-esim-dual-operation/' },
        },
      ],
    },
  },

  'mobile-setsuyaku-lab': {
    id: 'mobile-setsuyaku-lab',
    siteName: '元ケータイ乞食の通信費・経済圏パズル検証ラボ',
    shortName: '通信費パズルラボ',
    tagline: '規制時代のMNP・MVNO・ポイント経済圏を合法かつ安全に組み合わせて固定費を極限まで削る',
    description:
      '大手キャリアの割引罠を見抜き、楽天・au/UQ・ソフトバンク・docomo経済圏と格安SIMの最適組み合わせを損益分岐点ベースで検証します。',
    domain: 'mobile-setsuyaku-lab.example.com',
    siteUrl: 'https://mobile-setsuyaku-lab.example.com',
    isDark: false,
    themeColor: '#059669',
    ogImage: '/og-image.svg',
    accentColors: {
      primary: '#059669',
      secondary: '#10b981',
      accent: '#0d9488',
    },
    hero: {
      badge: '損益分岐点シミュレーション',
      titleLine1: '通信費と経済圏パズルで',
      titleHighlight: '固定費を年10万円削減',
      subtitle:
        'かつての一括0円時代を経てたどり着いた「令和の健全な通信費最適化」。サブブランド・MVNO・クレカ積立・家族割の損益分岐点を1円単位で計算します。',
      primaryCta: { label: '経済圏パズル実例を見る', href: '/articles/sample-mdx-showcase/' },
      secondaryCta: { label: '検証記事一覧', href: '/articles/' },
      stats: [
        { value: '-¥96,000', label: '世帯年間通信費削減例' },
        { value: '1円単位', label: '実質負担額計算' },
        { value: 'BL回避', label: '短期解約リスク解説' },
        { value: '最新改定', label: 'ポイント改悪即反映' },
      ],
      cards: [
        {
          tag: '低容量×povo/日本通信',
          variant: 'pro',
          priceLabel: '月額',
          priceValue: '¥290〜',
          points: ['1GB〜3GB最適解', 'eSIM即日開通', '違約金・縛りなし'],
        },
        {
          tag: '無制限×経済圏ポイント',
          variant: 'ultra',
          priceLabel: '実質',
          priceValue: '¥2,000台',
          points: ['SPU/クレカ還元加味', 'データ無制限', 'テザリング固定回線化'],
        },
        {
          tag: '家族セット割の見直し',
          variant: 'free',
          priceLabel: '見直し差',
          priceValue: '年5万円+',
          points: ['光回線セット罠検証', '単独格安SIMが安い例', '乗り換え手順図解'],
        },
      ],
    },
    categories: [
      { slug: 'sim-compare', label: '格安SIM・プラン比較', color: 'primary' },
      { slug: 'economy', label: 'ポイント経済圏パズル', color: 'success' },
      { slug: 'mnp', label: 'MNP・乗り換え手順', color: 'secondary' },
      { slug: 'caution', label: '規約改定・注意点', color: 'warning' },
    ],
    author: {
      name: '元ケータイ乞食・K',
      role: '固定費ハッカー / 通信・決済アナリスト',
      bio: '2010年代のMNP全盛期から通信業界のキャンペーン構造を追跡。現在は無理な回線回しを卒業し、家族全員がストレスなく維持できる最安パズルを研究。',
      credentials: '主要4キャリア＋MVNO15社以上の契約・請求明細検証実績',
      organization: '元ケータイ乞食の通信費・経済圏パズル検証ラボ',
      email: 'puzzle@mobile-setsuyaku-lab.example.com',
      location: '日本国内（請求時に開示）',
      established: '2025年1月',
      mission: '「複雑な割引条件の迷路を解き、誰が組んでも損しない通信費の正解を示す」',
    },
    prDisclosure: {
      shortLabel: 'PR・アフィリエイト広告を含みます',
      bannerText: '本記事には通信サービス・クレジットカード等のアフィリエイト広告（PR）が含まれます。実質金額は執筆時点の還元条件に基づく試算です。',
      footerDisclaimer:
        '通信プラン・ポイント還元条件は頻繁に変更されます。また短期解約等は各社の契約約款により制限を受ける場合がありますのでご注意ください。',
    },
    asp: {
      programs: [
        { name: '主要ASP（バリューコマース / A8.net / アクセストレード）', description: '格安SIM・光回線・クレジットカード公式' },
        { name: '紹介キャンペーン', description: '公式紹介コード経由特典（条件明記）' },
      ],
      defaultRel: 'noopener noreferrer sponsored',
    },
    sns: {
      x: 'https://x.com/setsuyaku_puz',
      xHandle: '@setsuyaku_puz',
      note: 'https://note.com/setsuyaku_puz',
    },
    footerLinks: {
      external: [
        { href: 'https://www.soumu.go.jp/main_sosiki/joho_tsusin/d_syohi/shohisha.html', label: '総務省 携帯電話ポータル' },
        { href: 'https://www.caa.go.jp/', label: '消費者庁' },
      ],
    },
    ranking: {
      title: 'データ容量別・最安パズル比較',
      subtitle: '「毎月何GB使うか」と「どの経済圏を使うか」で決まる現実的最安プラン',
      tabs: [
        {
          id: 'low-gb',
          label: '〜5GB（節約重視）',
          tableAriaLabel: '低容量格安SIM比較',
          columns: [
            { name: '日本通信SIM 1GB〜', rank: 1, price: '¥290/月' },
            { name: 'IIJmio 5GB (ギガプラン)', rank: 2, price: '¥950/月' },
            { name: 'povo 2.0 トッピング', rank: 3, price: '¥0〜' },
          ],
          rows: [
            {
              label: '月額基本料',
              values: [
                { text: '¥290 (1GB) / ¥1,390 (20GB)', status: 'price', highlight: true },
                { text: '¥950 (5GB音声)', status: 'price' },
                { text: '¥0 (+必要分購入)', status: 'price' },
              ],
            },
            {
              label: '通話オプション',
              values: [
                { text: '5分かけ放題/月70分無料選択可', status: 'check' },
                { text: '5分¥500', status: 'check' },
                { text: '5分¥550', status: 'check' },
              ],
            },
            {
              label: '昼休み速度',
              values: [{ text: '実用十分' }, { text: '混雑時やや低下' }, { text: 'キャリア品質で高速', highlight: true }],
            },
          ],
          cta: { label: '通信費パズル実例記事へ', href: '/articles/sample-mdx-showcase/' },
        },
        {
          id: 'unlimited',
          label: '大容量・無制限',
          tableAriaLabel: '大容量プラン比較',
          columns: [
            { name: '楽天モバイル 最強プラン', rank: 1, price: '¥3,278/月' },
            { name: 'ahamo 大盛り (110GB)', rank: 2, price: '¥4,950/月' },
            { name: 'LINEMO ベストプランV (30GB)', rank: 3, price: '¥2,970/月' },
          ],
          rows: [
            {
              label: '上限料金',
              values: [
                { text: '¥3,278 (無制限)', status: 'price', highlight: true },
                { text: '¥4,950 (110GB)', status: 'price' },
                { text: '¥2,970 (30GB)', status: 'price' },
              ],
            },
            {
              label: '経済圏シナジー',
              values: [
                { text: '楽天市場SPU+4倍等', highlight: true },
                { text: 'dカード連携' },
                { text: 'PayPay連携' },
              ],
            },
          ],
          cta: { label: '全比較記事一覧を見る', href: '/articles/' },
        },
      ],
    },
  },

  'offgrid-diy-lab': {
    id: 'offgrid-diy-lab',
    siteName: '補助金＆DIYオフグリッド要塞化ラボ',
    shortName: 'オフグリッドDIYラボ',
    tagline: 'ポータブル電源・太陽光パネル・断熱DIY・補助金活用で電気代高騰と停電に備える',
    description:
      'リン酸鉄リチウム電池・ソーラーパネルDIY・ハイブリッドインバーター・断熱内窓DIY、そして自治体補助金の申請攻略まで実測発電ログで解説。',
    domain: 'offgrid-diy-lab.example.com',
    siteUrl: 'https://offgrid-diy-lab.example.com',
    isDark: false,
    themeColor: '#1b5e3a',
    ogImage: '/og-image.svg',
    accentColors: {
      primary: '#1b5e3a',
      secondary: '#2e7d4f',
      accent: '#84cc16',
    },
    hero: {
      badge: '実測発電・節電データ公開',
      titleLine1: '自宅の電力自給と節電を',
      titleHighlight: '補助金×DIYで要塞化',
      subtitle:
        '高額な訪問販売に頼らない。ポータブル電源とソーラーパネルのハイブリッド運用、内窓DIY断熱、DR補助金・自治体補助金の活用術を実測kWhデータで検証。',
      primaryCta: { label: 'オフグリッド実測例を見る', href: '/articles/sample-mdx-showcase/' },
      secondaryCta: { label: 'DIY・補助金記事一覧', href: '/articles/' },
      stats: [
        { value: '4.2kWh', label: '日平均DIY発電量' },
        { value: '最大50%', label: '断熱・節電補助金活用' },
        { value: 'LFP', label: 'リン酸鉄電池安全性検証' },
        { value: '実測', label: '冬場・曇天ログ公開' },
      ],
      cards: [
        {
          tag: 'ポタ電＋ベランダ発電',
          variant: 'pro',
          priceLabel: '初期投資',
          priceValue: '¥140,000〜',
          points: ['電気工事士不要構成', '200W×2枚ソーラー', '昼間家電のオフセット'],
        },
        {
          tag: '蓄電池・内窓 補助金攻略',
          variant: 'ultra',
          priceLabel: '補助率目安',
          priceValue: '1/3〜1/2',
          points: ['国＋自治体併用ワザ', '申請スケジュール管理', '回収年数シミュレーション'],
        },
        {
          tag: '停電バックアップ設計',
          variant: 'free',
          priceLabel: '連続稼働',
          priceValue: '72時間+',
          points: ['冷蔵庫＋通信維持', 'パススルー負荷確認', '安全ブレーカー対策'],
        },
      ],
    },
    categories: [
      { slug: 'solar-diy', label: '太陽光・ポタ電DIY', color: 'primary' },
      { slug: 'subsidy', label: '補助金・回収シミュレーション', color: 'success' },
      { slug: 'insulation', label: '断熱・省エネDIY', color: 'secondary' },
      { slug: 'safety', label: '電気安全・法規注意点', color: 'warning' },
    ],
    author: {
      name: '要塞化オーナー M.Y.',
      role: 'オフグリッドDIY実践者 / 省エネ設備研究家',
      bio: '築20年超の戸建てをDIY断熱と独立電源システムで「停電しても暮らせる家」へ改装中。ワットチェッカーと日射量ログに基づく現実的な投資回収計算が信条。',
      credentials: '第二種電気工事士視点での安全設計解説・年間電力消費38%削減実績',
      organization: '補助金＆DIYオフグリッド要塞化ラボ',
      email: 'energy@offgrid-diy-lab.example.com',
      location: '日本国内（請求時に開示）',
      established: '2025年1月',
      mission: '「無理のないDIYと公的補助金の組み合わせで、家計防衛と防災力を両立する」',
    },
    prDisclosure: {
      shortLabel: 'PR・アフィリエイト広告を含みます',
      bannerText: '本記事にはポータブル電源・DIY資材等のアフィリエイト広告（PR）が含まれます。系統連系や屋内配線工事には電気工事士資格が必要です。',
      footerDisclaimer:
        '電気工事を伴う施工は法令により電気工事士資格が必要です。無資格での屋内配線作業は行わず、資格範囲またはメーカー規定のプラグ接続範囲で安全に運用してください。',
    },
    asp: {
      programs: [
        { name: 'ポータブル電源公式アフィリエイト（A8.net / もしも）', description: 'EcoFlow / Jackery / BLUETTI 等' },
        { name: 'Amazonアソシエイト・楽天', description: 'ソーラーケーブル・プラダン・断熱資材・計測器' },
      ],
      defaultRel: 'noopener noreferrer sponsored',
    },
    sns: {
      x: 'https://x.com/offgrid_diy_lab',
      xHandle: '@offgrid_diy_lab',
      youtube: 'https://youtube.com/@offgrid_diy_lab',
    },
    footerLinks: {
      external: [
        { href: 'https://www.enecho.meti.go.jp/', label: '経済産業省 資源エネルギー庁' },
        { href: 'https://jutaku-shoene2025.mlit.go.jp/', label: '住宅省エネキャンペーン情報' },
      ],
    },
    ranking: {
      title: '導入規模別・オフグリッド構成比較',
      subtitle: '資格不要のミニ構成から補助金活用の本格設備までコストと回収年数を比較',
      tabs: [
        {
          id: 'portable',
          label: 'ポタ電＋ソーラー入門',
          tableAriaLabel: 'ポータブル電源容量別比較',
          columns: [
            { name: '2,000Whクラス (LFP)', rank: 1, price: '¥130,000〜' },
            { name: '1,000Whクラス (LFP)', rank: 2, price: '¥75,000〜' },
            { name: '500Wh 防災ミニ', rank: 3, price: '¥40,000〜' },
          ],
          rows: [
            {
              label: 'セール時実売目安',
              values: [
                { text: '¥130,000前後', status: 'price', highlight: true },
                { text: '¥75,000前後', status: 'price' },
                { text: '¥40,000前後', status: 'price' },
              ],
            },
            {
              label: '冷蔵庫＋電子レンジ稼働',
              values: [
                { text: '同時運用可（2000W出力）', status: 'check', highlight: true },
                { text: '電子レンジは単独なら可', status: 'check' },
                { text: '出力不足（非対応）', status: 'cross' },
              ],
            },
            {
              label: 'ソーラー入力上限',
              values: [{ text: '800W〜1,000W' }, { text: '400W〜500W' }, { text: '100W〜200W' }],
            },
          ],
          cta: { label: '実測発電＆コスト比較を見る', href: '/articles/sample-mdx-showcase/' },
        },
        {
          id: 'subsidy',
          label: '断熱DIY・補助金活用',
          tableAriaLabel: '断熱・省エネ対策比較',
          columns: [
            { name: 'メーカー内窓（補助金併用）', rank: 1, price: '実質半額〜' },
            { name: 'DIYポリカ内窓', rank: 2, price: '1窓¥6,000〜' },
            { name: '断熱シート貼付', rank: 3, price: '1窓¥1,500〜' },
          ],
          rows: [
            {
              label: '断熱・結露抑止効果',
              values: [
                { text: '極めて高い', status: 'check', highlight: true },
                { text: '高い（隙間処理次第）', status: 'check' },
                { text: '限定的', status: 'cross' },
              ],
            },
            {
              label: '補助金対象',
              values: [
                { text: '対象（先進的窓リノベ等）', status: 'check', highlight: true },
                { text: '対象外', status: 'cross' },
                { text: '対象外', status: 'cross' },
              ],
            },
          ],
          cta: { label: '検証記事一覧へ', href: '/articles/' },
        },
      ],
    },
  },

  'travel-cost-lab': {
    id: 'travel-cost-lab',
    siteName: '見栄っ張り夫のホテル予約コスパ攻略ラボ',
    shortName: 'ホテルコスパ攻略ラボ',
    tagline: '高級ホテル・温泉宿に「半額近い実質負担」で泊まるための予約サイト・クレカ・会員術',
    description:
      '一休・楽天トラベル・公式ベストレート・マリオット系/ヒルトン系カードの特典を徹底比較。見栄を張りつつ家計は守るホテル予約コスパ攻略メディア。',
    domain: 'travel-cost-lab.example.com',
    siteUrl: 'https://travel-cost-lab.example.com',
    isDark: false,
    themeColor: '#7c1d34',
    ogImage: '/og-image.svg',
    accentColors: {
      primary: '#7c1d34',
      secondary: '#9f2442',
      accent: '#d97706',
    },
    hero: {
      badge: '予約ルート別・実額検証',
      titleLine1: '憧れの高級ホテルに',
      titleHighlight: '賢くお得に宿泊する技術',
      subtitle:
        '「妻や家族に良い部屋を見せてあげたい、でも定価は高すぎる」。公式サイト・OTAポイント即時利用・ふるさと納税・ホテル系クレカの損益分岐点を実予約で比較します。',
      primaryCta: { label: '予約ルート比較を見る', href: '/articles/sample-mdx-showcase/' },
      secondaryCta: { label: '宿泊実録・攻略一覧', href: '/articles/' },
      stats: [
        { value: '年30泊+', label: '自腹宿泊検証' },
        { value: '-32%', label: '平均実質宿泊費削減' },
        { value: 'レイトCO', label: '会員特典バリュー換算' },
        { value: '実額比較', label: '税サ込でフェア比較' },
      ],
      cards: [
        {
          tag: '一休.com ダイヤモンド活用',
          variant: 'pro',
          priceLabel: '実質割引',
          priceValue: '10〜20%OFF',
          points: ['ポイント即時利用可', '厳選高級宿のタイムセール', 'レイトアウト特典宿多数'],
        },
        {
          tag: 'ホテル系クレカ×公式予約',
          variant: 'ultra',
          priceLabel: '無料宿泊',
          priceValue: '年1〜2泊',
          points: ['朝食無料・客室UG', 'ベストレート保証併用', '決済修行の損益検証'],
        },
        {
          tag: '楽天トラベル 5と0の日',
          variant: 'free',
          priceLabel: 'クーポン',
          priceValue: '最大15%OFF',
          points: ['高級宿クーポン併用', '楽天経済圏ポイント活用', '国内温泉宿に強い'],
        },
      ],
    },
    categories: [
      { slug: 'ota-compare', label: '予約サイト比較', color: 'primary' },
      { slug: 'hotel-card', label: 'ホテル系クレカ・会員術', color: 'warning' },
      { slug: 'stay-report', label: '自腹宿泊レポート', color: 'secondary' },
      { slug: 'saving-hack', label: 'ふるさと納税・割引技', color: 'success' },
    ],
    author: {
      name: '見栄っ張り夫（旅コスパ研究家）',
      role: 'ホテル予約オタク / 年30泊マイラー',
      bio: '「家族旅行くらい良い宿に泊まりたい」という見栄と「お小遣い・家計予算」の狭間で戦うサラリーマン。同一日程・同一客室で全OTAの税サ込価格を比較するのが趣味。',
      credentials: '国内外ラグジュアリーホテル・高級旅館の自腹宿泊レビュー多数',
      organization: '見栄っ張り夫のホテル予約コスパ攻略ラボ',
      email: 'concierge@travel-cost-lab.example.com',
      location: '日本国内（請求時に開示）',
      established: '2025年1月',
      mission: '「同じ部屋・同じサービスを、情報戦だけで数万円安くスマートに予約する」',
    },
    prDisclosure: {
      shortLabel: 'PR・旅行予約サイト提携広告を含みます',
      bannerText: '本記事にはホテル予約サイト（OTA）・クレジットカード等のアフィリエイト広告（PR）が含まれます。料金は調査日時点の税サ込価格です。',
      footerDisclaimer:
        '宿泊料金・会員特典・クーポン条件は日程や空室状況により変動します。ご予約確定前に各予約サイトの最終支払額・キャンセル規定をご確認ください。',
    },
    asp: {
      programs: [
        { name: '旅行予約OTA（バリューコマース / A8.net）', description: '一休.com / 楽天トラベル / じゃらん / Agoda 等' },
        { name: 'クレジットカード・ふるさと納税ASP', description: '各種トラベル系カード・自治体宿泊クーポン' },
      ],
      defaultRel: 'noopener noreferrer sponsored',
    },
    sns: {
      x: 'https://x.com/travel_cost_lab',
      xHandle: '@travel_cost_lab',
      instagram: 'https://instagram.com/travel_cost_lab',
    },
    footerLinks: {
      external: [
        { href: 'https://www.mlit.go.jp/kankocho/', label: '観光庁' },
        { href: 'https://www.ikyu.com/', label: '一休.com' },
      ],
    },
    ranking: {
      title: '宿タイプ別・最安予約ルート比較',
      subtitle: '「外資系ラグジュアリー」「国内高級温泉宿」「記念日ディナー付き」の最適ルート',
      tabs: [
        {
          id: 'luxury',
          label: '国内高級宿・温泉',
          tableAriaLabel: '国内高級宿予約ルート比較',
          columns: [
            { name: '一休.com（ポイント即時利用）', rank: 1, price: '実額最安級' },
            { name: '楽天トラベル（5と0の日）', rank: 2, price: 'クーポン強力' },
            { name: '公式サイト直接予約', rank: 3, price: '特典付きプラン' },
          ],
          rows: [
            {
              label: '値引きの分かりやすさ',
              values: [
                { text: 'その場で現金値引き（即時利用）', status: 'check', highlight: true },
                { text: 'クーポン＋後日ポイント還元', status: 'check' },
                { text: '定価寄りだが独自特典あり', status: 'check' },
              ],
            },
            {
              label: '会員特典（レイトCO等）',
              values: [
                { text: 'ダイヤモンド特典が強力', highlight: true },
                { text: '宿ごとの個別特典' },
                { text: '公式会員向け優遇' },
              ],
            },
            {
              label: '向いている宿',
              values: [{ text: 'ラグジュアリー旅館・シティホテル' }, { text: '全国温泉宿・家族旅行' }, { text: 'ベストレート保証対象宿' }],
            },
          ],
          cta: { label: '予約ルート実額比較記事を読む', href: '/articles/sample-mdx-showcase/' },
        },
        {
          id: 'chain',
          label: '外資系ホテルチェーン',
          tableAriaLabel: '外資系ホテル予約比較',
          columns: [
            { name: '公式サイト＋上級会員', rank: 1, price: '朝食・UG価値大' },
            { name: '一休 / Amex FHR等', rank: 2, price: 'クレジット特典' },
            { name: '海外OTAセール', rank: 3, price: '素泊まり最安' },
          ],
          rows: [
            {
              label: '朝食・ラウンジ価値',
              values: [
                { text: '2名分無料で¥10,000相当浮く', status: 'check', highlight: true },
                { text: 'プラン特典で付帯可', status: 'check' },
                { text: '原則対象外', status: 'cross' },
              ],
            },
            {
              label: '宿泊実績加算',
              values: [
                { text: '対象', status: 'check' },
                { text: 'プランにより対象外', status: 'cross' },
                { text: '対象外', status: 'cross' },
              ],
            },
          ],
          cta: { label: '攻略記事一覧を見る', href: '/articles/' },
        },
      ],
    },
  },
};

function resolveThemeId(): ThemeId {
  const fromViteEnv =
    typeof import.meta !== 'undefined' &&
    (import.meta as { env?: Record<string, string | undefined> }).env?.PUBLIC_SITE_THEME;
  const fromProcessEnv = typeof process !== 'undefined' ? process.env?.PUBLIC_SITE_THEME : undefined;
  const candidate = fromViteEnv || fromProcessEnv;

  if (candidate && candidate in SITE_PRESETS) {
    return candidate as ThemeId;
  }
  return DEFAULT_THEME;
}

export const ACTIVE_THEME: ThemeId = resolveThemeId();

export function getSitePreset(id?: ThemeId): SitePreset {
  if (id && id in SITE_PRESETS) {
    return SITE_PRESETS[id];
  }
  return SITE_PRESETS[ACTIVE_THEME];
}

export const siteConfig: SitePreset = getSitePreset(ACTIVE_THEME);
