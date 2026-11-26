import { asset, params } from '../router';

/**
 * 素材を「原寸」で1枚ずつ並べるページ（Figma キャプチャ用）
 * 各 <figure class="artboard"> を Select element でキャプチャすると、原寸のフレームになります。
 *   ?page=artboards&set=banners|products|email&figma=1
 */
type Board = { name: string; file: string; w: number; h: number; use: string };

const SETS: Record<string, { title: string; boards: Board[] }> = {
  banners: {
    title: '02 — Promotional Banners',
    boards: [
      { name: 'Banner / Campaign PC', file: 'assets/banners/campaign-pc.svg', w: 1200, h: 480, use: '店舗トップ・セール会場' },
      { name: 'Banner / Campaign SP', file: 'assets/banners/campaign-sp.svg', w: 750, h: 1280, use: 'スマホ版トップ' },
      { name: 'Banner / Coupon', file: 'assets/banners/coupon.svg', w: 960, h: 300, use: '商品ページ・カート前' },
    ],
  },
  products: {
    title: '03 — Product Images',
    boards: [
      { name: 'Product / 01 Main', file: 'assets/products/serum-01-main.svg', w: 1200, h: 1200, use: 'メイン画像（テキストなし）' },
      { name: 'Product / 02 Sale', file: 'assets/products/serum-02-sale.svg', w: 1200, h: 1200, use: '販促画像' },
      { name: 'Product / 03 Benefits', file: 'assets/products/serum-03-benefits.svg', w: 1200, h: 1200, use: '特長' },
      { name: 'Product / 04 Ingredients', file: 'assets/products/serum-04-ingredients.svg', w: 1200, h: 1200, use: '成分' },
      { name: 'Product / 05 How to use', file: 'assets/products/serum-05-howto.svg', w: 1200, h: 1200, use: '使い方' },
      { name: 'Product / 06 Specs', file: 'assets/products/serum-06-specs.svg', w: 1200, h: 1200, use: '仕様' },
      { name: 'Thumb / Serum', file: 'assets/products/serum-thumb.svg', w: 600, h: 600, use: '関連商品・メール' },
      { name: 'Thumb / Lotion', file: 'assets/products/lotion-thumb.svg', w: 600, h: 600, use: '関連商品・メール' },
      { name: 'Thumb / Cream', file: 'assets/products/cream-thumb.svg', w: 600, h: 600, use: '関連商品・メール' },
    ],
  },
  email: {
    title: '05 — Email Newsletter / Hero',
    boards: [{ name: 'Email / Hero', file: 'assets/email/hero.svg', w: 1200, h: 760, use: 'メール冒頭（表示幅600px）' }],
  },
  brand: {
    title: '06 — Design System / Brand mark',
    boards: [{ name: 'Brand / Seal 瑞葉', file: 'assets/icons/mizuha-mark.svg', w: 256, h: 256, use: 'ロゴ・ファビコン' }],
  },
};

export default function Artboards() {
  const key = params().get('set') ?? 'banners';
  const set = SETS[key] ?? SETS.banners;
  const figma = params().has('figma') ? '&figma=1' : '';

  return (
    <main className="artboards">
      <header className="artboards__head">
        <div>
          <h1>{set.title}</h1>
          <p>原寸のアートボード。各フレームを個別にキャプチャしてください。</p>
        </div>
        <nav className="artboards__sets" aria-label="セット">
          {Object.entries(SETS).map(([k, s]) => (
            <a key={k} href={`?page=artboards&set=${k}${figma}`} aria-current={k === key ? 'page' : undefined}>
              {s.title.split(' — ')[1]}
            </a>
          ))}
        </nav>
      </header>
      <div className="artboards__list">
        {set.boards.map((b) => (
          <figure key={b.file} className="artboard" data-figma-frame={b.name}>
            <figcaption>
              <b>{b.name}</b>
              <span>
                <i>{b.w} × {b.h}</i>　{b.use}
              </span>
            </figcaption>
            <div className="artboard__canvas" style={{ width: b.w, height: b.h }}>
              <img src={asset(b.file)} alt={b.name} width={b.w} height={b.h} style={{ width: b.w, height: b.h }} />
            </div>
          </figure>
        ))}
      </div>
    </main>
  );
}
