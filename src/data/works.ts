import type { Route } from '../router';

export type Work = {
  no: string;
  route: Route;
  title: string;
  titleEn: string;
  lead: string;
  thumb: string;
  /** サムネイル枠に収める（横長バナーなど切り抜きたくない画像） */
  contain?: boolean;
  tags: string[];
};

export const works: Work[] = [
  {
    no: '01',
    route: '/banners',
    title: '販促バナー',
    titleEn: 'PROMOTION BANNER',
    lead: '冬の保湿フェアのメインバナーをPC・スマートフォン用に制作。クーポン獲得バナーとあわせて、セール期間・割引率・特典がひと目で伝わる構成にしました。',
    thumb: 'assets/banners/campaign-pc.svg',
    contain: true,
    tags: ['1200×480 / 750×1280 / 960×300', 'Illustrator', 'SVG'],
  },
  {
    no: '02',
    route: '/product-images',
    title: '商品画像',
    titleEn: 'PRODUCT IMAGES',
    lead: 'メイン画像から特長インフォグラフィック、成分・使い方・仕様まで、商品ページのギャラリー6枚を一貫したトーンで制作しました。',
    thumb: 'assets/products/serum-03-benefits.svg',
    tags: ['1200×1200 正方形', 'Photoshop / Illustrator', 'SVG'],
  },
  {
    no: '03',
    route: '/product',
    title: '商品詳細ページ',
    titleEn: 'PRODUCT DETAIL PAGE',
    lead: 'モール型ECを想定した商品ページ。ギャラリー、価格・割引表示、購入ボタン、レビュー、商品仕様までをレスポンシブで実装しました。',
    thumb: 'assets/products/serum-02-sale.svg',
    tags: ['レスポンシブ', 'React / TypeScript', 'CSS'],
  },
  {
    no: '04',
    route: '/newsletter',
    title: 'メールマガジン',
    titleEn: 'E-MAIL NEWSLETTER',
    lead: '会員様向けのセール先行告知メール。主要メールソフトで崩れにくいテーブルレイアウトとインラインCSSでコーディングしました。',
    thumb: 'assets/email/hero.svg',
    tags: ['幅600px', 'HTML / インラインCSS', 'スマホ対応'],
  },
];
