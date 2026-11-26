// SVGアセットを生成し、メール用にPNGへ書き出すスクリプト
//   npm run assets
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as S from './lib/scenes.mjs';
import { launchBrowser } from './lib/browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');

// [出力先, 生成関数, メール用PNGの書き出し名（任意）]
const jobs = [
  ['assets/banners/campaign-pc.svg', S.bannerPc],
  ['assets/banners/campaign-sp.svg', S.bannerSp],
  ['assets/banners/coupon.svg', S.bannerCoupon, 'coupon.png'],
  ['assets/products/serum-01-main.svg', S.productMain],
  ['assets/products/serum-02-sale.svg', S.productSale],
  ['assets/products/serum-03-benefits.svg', S.productBenefits, 'benefits.png'],
  ['assets/products/serum-04-ingredients.svg', S.productIngredients],
  ['assets/products/serum-05-howto.svg', S.productHowto],
  ['assets/products/serum-06-specs.svg', S.productSpecs],
  ['assets/products/serum-thumb.svg', S.productSerumThumb, 'serum.png'],
  ['assets/products/lotion-thumb.svg', S.productLotion, 'lotion.png'],
  ['assets/products/cream-thumb.svg', S.productCream, 'cream.png'],
  ['assets/email/hero.svg', S.emailHero, 'hero.png'],
  ['assets/icons/mizuha-mark.svg', S.iconMark],
];

const sizeOf = (svg) => {
  const m = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  return { width: Number(m[1]), height: Number(m[2]) };
};

const browser = await launchBrowser();
const page = await browser.newPage();

for (const [out, fn, png] of jobs) {
  const file = path.join(pub, out);
  await fs.mkdir(path.dirname(file), { recursive: true });
  const content = fn();
  await fs.writeFile(file, content, 'utf8');
  console.log('SVG  ', out);

  if (png) {
    const { width, height } = sizeOf(content);
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
    const pngPath = path.join(pub, 'email/images', png);
    await fs.mkdir(path.dirname(pngPath), { recursive: true });
    await page.screenshot({ path: pngPath, clip: { x: 0, y: 0, width, height } });
    console.log('PNG  ', path.relative(pub, pngPath));
  }
}

await browser.close();
