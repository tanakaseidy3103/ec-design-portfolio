// ビルド済みサイト（dist）をローカルで配信し、
//   1) 各ページのスクリーンショット（PC / スマホ）を screenshots/ に保存
//   2) 複数の画面幅で「横スクロールのはみ出し」「画像の読み込み失敗」を自動チェック
// 使い方: npm run build && npm run screenshots
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import { launchBrowser } from './lib/browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'screenshots');
await fs.mkdir(outDir, { recursive: true });

const PAGES = [
  ['01-home', '#/'],
  ['02-banners', '#/banners'],
  ['03-product-images', '#/product-images'],
  ['04-product-page', '#/product'],
  ['05-newsletter', '#/newsletter'],
];
const CHECK_WIDTHS = [320, 375, 414, 768, 1024, 1280, 1440];

const server = await preview({ root, preview: { port: 4179, strictPort: false }, logLevel: 'silent' });
const base = server.resolvedUrls.local[0];
const browser = await launchBrowser();
const page = await browser.newPage();

/** 遅延読み込み画像をすべて読み込ませる */
async function settle() {
  await page.evaluate(async () => {
    // 横スクロール内など画面外に残る遅延読み込み画像も確実に読み込む
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = 'eager'));
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
    const timeout = new Promise((r) => setTimeout(r, 5000));
    await Promise.race([timeout, Promise.all(
      [...document.images].map((img) =>
        img.complete
          ? null
          : new Promise((r) => {
              img.addEventListener('load', r, { once: true });
              img.addEventListener('error', r, { once: true });
            }),
      ),
    )]);
  });
  await new Promise((r) => setTimeout(r, 300));
}

async function open(hash, width, height = 900) {
  await page.setViewport({ width, height, deviceScaleFactor: 1, isMobile: width < 768, hasTouch: width < 768 });
  await page.goto(`${base}${hash}`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  await settle();
}

// ---- 1) スクリーンショット ----
for (const [name, hash] of PAGES) {
  await open(hash, 1440);
  await page.screenshot({ path: path.join(outDir, `${name}-pc.png`), fullPage: true });
  await open(hash, 390, 844);
  await page.screenshot({ path: path.join(outDir, `${name}-sp.png`), fullPage: true });
  console.log('📸', name);
}
// ファーストビュー（商品ページ）
await open('#/product', 1440, 900);
await page.screenshot({ path: path.join(outDir, '04-product-page-firstview-pc.png') });
await open('#/product', 390, 844);
await page.screenshot({ path: path.join(outDir, '04-product-page-firstview-sp.png') });
// メール単体
for (const [label, width] of [['pc', 680], ['sp', 375]]) {
  await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
  await page.goto(`${base}email/newsletter.html`, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(outDir, `06-email-${label}.png`), fullPage: true });
}
console.log('📸 email');

// ---- 2) レスポンシブチェック ----
let problems = 0;
for (const [name, hash] of PAGES) {
  for (const width of CHECK_WIDTHS) {
    await open(hash, width);
    const result = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const overflow = document.documentElement.scrollWidth - vw;
      const offenders = [];
      // 意図的な横スクロール領域（カテゴリナビ等）の中身は除外
      const inScroller = (el) => {
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
          if (['auto', 'scroll', 'hidden'].includes(getComputedStyle(p).overflowX)) return true;
        }
        return false;
      };
      if (overflow > 0) {
        for (const el of document.querySelectorAll('body *')) {
          if (inScroller(el)) continue;
          const r = el.getBoundingClientRect();
          if (r.right > vw + 1 && r.width > 0) {
            offenders.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} (right=${Math.round(r.right)})`);
          }
          if (offenders.length >= 5) break;
        }
      }
      const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src);
      return { overflow, offenders, broken };
    });
    const ok = result.overflow <= 0 && result.broken.length === 0;
    if (!ok) problems++;
    console.log(`${ok ? '✅' : '❌'} ${name.padEnd(20)} ${String(width).padStart(4)}px` +
      (result.overflow > 0 ? `  横はみ出し ${result.overflow}px: ${result.offenders.join(', ')}` : '') +
      (result.broken.length ? `  画像エラー: ${result.broken.join(', ')}` : ''));
  }
}

await browser.close();
await server.close?.();
server.httpServer?.close();
console.log(problems ? `\n${problems}件の問題があります` : '\nすべての画面幅で横はみ出し・画像エラーはありません');
process.exit(problems ? 1 : 0);
