// Figma キャプチャ前の確認スクリプト
//   npm run build && npm run figma:check
// 各キャプチャURLを ?figma=1 で開き、Figma が読むことになる DOM の状態を数値で確認します。
//  - インラインSVG数・図形数・SVG内テキスト数（＝ベクター/テキストレイヤーになる要素）
//  - HTMLのテキストノード数（＝テキストレイヤーになる要素）
//  - 残っているラスター画像・iframe（＝画像のまま/取り込まれない要素）
//  - 紙ノイズ（Figmaで再現不可）が残っていないか、横はみ出しがないか
// あわせて screenshots/figma/ にプレビューを保存します。
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import { launchBrowser } from './lib/browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'screenshots', 'figma');
await fs.mkdir(outDir, { recursive: true });

const TARGETS = [
  ['01-home', '', [1440, 390]],
  ['02-banners-artboards', 'artboards&set=banners', [1440]],
  ['02-banners-page', 'banners', [1440, 390]],
  ['03-products-artboards', 'artboards&set=products', [1440]],
  ['03-products-page', 'product-images', [1440, 390]],
  ['04-product-detail', 'product', [1440, 390]],
  ['05-email', 'newsletter', [1440, 390]],
  ['05-email-hero', 'artboards&set=email', [1440]],
  ['06-design-system', 'design-system', [1440, 390]],
  ['06-brand', 'artboards&set=brand', [1440]],
];

const server = await preview({ root, preview: { port: 4181, strictPort: false }, logLevel: 'silent' });
const base = server.resolvedUrls.local[0];
const browser = await launchBrowser();
const page = await browser.newPage();
let problems = 0;

for (const [name, p, widths] of TARGETS) {
  for (const width of widths) {
    await page.setViewport({ width, height: 900, isMobile: width < 768, hasTouch: width < 768 });
    const url = `${base}?${p ? `page=${p}&` : ''}figma=1`;
    await page.goto(url, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    // インライン展開の完了を待つ
    await page.waitForFunction(() => window.__figmaPending && window.__figmaPending() === 0 && document.querySelectorAll('svg[data-figma-from]').length > 0, { timeout: 20000 }).catch(() => {});
    await new Promise((r) => setTimeout(r, 300));

    const m = await page.evaluate(() => {
      const visible = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
      const svgs = [...document.querySelectorAll('svg[data-figma-from]')].filter(visible);
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let htmlText = 0;
      while (walker.nextNode()) {
        const n = walker.currentNode;
        if (n.textContent.trim() && !n.parentElement.closest('svg, style, script') && visible(n.parentElement)) htmlText++;
      }
      const rasters = [...document.querySelectorAll('img')].filter((i) => visible(i)).map((i) => i.getAttribute('src'));
      return {
        mode: document.documentElement.dataset.figma === 'true',
        svgs: svgs.length,
        shapes: svgs.reduce((n, s) => n + s.querySelectorAll('path,rect,circle,ellipse,line,polyline').length, 0),
        svgText: svgs.reduce((n, s) => n + s.querySelectorAll('text').length, 0),
        htmlText,
        rasters,
        iframes: [...document.querySelectorAll('iframe')].filter(visible).length,
        grain: document.querySelectorAll('svg[data-figma-from] [filter*="grain"]').length,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });
    await page.screenshot({ path: path.join(outDir, `${name}-${width}.png`), fullPage: true });

    const bad = !m.mode || m.rasters.length || m.iframes || m.grain || m.overflow > 0;
    if (bad) problems++;
    console.log(
      `${bad ? '❌' : '✅'} ${(name + ' ' + width).padEnd(30)} SVG ${String(m.svgs).padStart(3)}  図形 ${String(m.shapes).padStart(5)}  SVGテキスト ${String(m.svgText).padStart(4)}  HTMLテキスト ${String(m.htmlText).padStart(4)}` +
        (m.rasters.length ? `  画像のまま: ${m.rasters.join(', ')}` : '') +
        (m.iframes ? `  iframe ${m.iframes}` : '') +
        (m.grain ? `  ノイズ ${m.grain}` : '') +
        (m.overflow > 0 ? `  横はみ出し ${m.overflow}px` : ''),
    );
  }
}

await browser.close();
server.httpServer?.close();
console.log(problems ? `\n${problems}件の問題があります` : '\nすべてのキャプチャ対象：ラスター画像・iframe・ノイズなし、横はみ出しなし');
process.exit(problems ? 1 : 0);
