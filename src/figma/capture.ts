/**
 * Figma「Design Layers」キャプチャ用モード（?figma=1 のときだけ有効）
 *
 * Figma の code to canvas / Chrome拡張は、スクリーンショットではなく「ライブDOM」を読んで
 * 編集可能なレイヤーに変換します。<img src="*.svg"> のままだと1枚の画像として取り込まれるため、
 * このモードでは SVG をインラインの <svg> に展開して、図形・線・テキストを個別のレイヤーにします。
 *
 *  - 元の <img> は非表示にして残す（Reactの管理するDOMを壊さない・ギャラリーの切り替えにも追従）
 *  - 紙の質感（feTurbulence のノイズ）は Figma で再現できず黒い面になるため、このモードでのみ除去
 *  - 同じページに同じ SVG が複数並ぶため、グラデーション等の id を個別に付け替える
 *  - 通常表示（?figma なし）には一切影響しない
 */
import { params } from '../router';

export const isFigmaMode = () => params().has('figma');

const cache = new Map<string, Promise<string>>();
let seq = 0;

const load = (src: string) => {
  if (!cache.has(src)) cache.set(src, fetch(src).then((r) => r.text()));
  return cache.get(src)!;
};

/** object-fit / object-position → preserveAspectRatio */
function aspect(cs: CSSStyleDeclaration) {
  if (cs.objectFit === 'fill') return 'none';
  const [x = '50%', y = '50%'] = cs.objectPosition.split(' ');
  const ax = x === '0%' || x === '0px' ? 'xMin' : x === '100%' ? 'xMax' : 'xMid';
  const ay = y === '0%' || y === '0px' ? 'YMin' : y === '100%' ? 'YMax' : 'YMid';
  return `${ax}${ay} ${cs.objectFit === 'cover' ? 'slice' : 'meet'}`;
}

/** 表示サイズ・変形・影など、見た目に関わる値だけを引き継ぐ */
const COPY = ['display', 'margin', 'transform', 'transformOrigin', 'boxShadow', 'borderRadius', 'opacity', 'verticalAlign'] as const;

async function inline(img: HTMLImageElement) {
  const src = img.getAttribute('src') ?? '';
  if (img.dataset.figmaInlined === src) return;
  img.dataset.figmaInlined = src;

  if (!img.complete) await new Promise((r) => img.addEventListener('load', r, { once: true }));
  const markup = await load(img.src);
  if (img.dataset.figmaInlined !== src || !img.isConnected) return;

  const doc = new DOMParser().parseFromString(markup, 'image/svg+xml');
  const svg = doc.documentElement as unknown as SVGSVGElement;
  if (svg.nodeName !== 'svg') return;

  // 1) Figma で再現できない紙のノイズを除去
  svg.querySelectorAll('[filter="url(#grain)"], filter#grain').forEach((n) => n.remove());

  // 2) id の付け替え（複数のインラインSVGで定義が衝突しないように）
  const prefix = `f${++seq}-`;
  svg.querySelectorAll('[id]').forEach((n) => n.setAttribute('id', prefix + n.id));
  svg.querySelectorAll('*').forEach((n) => {
    for (const a of Array.from(n.attributes)) {
      if (a.value.includes('url(#')) n.setAttribute(a.name, a.value.replace(/url\(#/g, `url(#${prefix}`));
    }
  });

  // 3) <img> の見た目（サイズ・トリミング・変形）を引き継ぐ
  const cs = getComputedStyle(img);
  const box = img.getBoundingClientRect();
  svg.setAttribute('width', String(Math.round(box.width)));
  svg.setAttribute('height', String(Math.round(box.height)));
  svg.setAttribute('preserveAspectRatio', aspect(cs));
  for (const k of COPY) (svg.style as unknown as Record<string, string>)[k] = cs[k] as string;
  svg.style.width = `${box.width}px`;
  svg.style.height = `${box.height}px`;
  svg.style.maxWidth = 'none';
  svg.style.overflow = 'hidden';
  if (cs.display === 'inline') svg.style.display = 'inline-block';
  const name = img.alt || src.split('/').pop()!.replace('.svg', '');
  svg.setAttribute('aria-label', name);
  svg.setAttribute('data-figma-layer', name);
  svg.querySelector('title')?.remove();

  // 4) 差し替え（前回のインラインSVGがあれば置き換え）
  const prev = img.nextElementSibling;
  if (prev?.hasAttribute('data-figma-from')) prev.remove();
  const node = document.importNode(svg, true);
  node.setAttribute('data-figma-from', src);
  img.style.display = 'none';
  img.after(node);
}

function scan() {
  document.querySelectorAll<HTMLImageElement>('img[src$=".svg"]').forEach((img) => {
    if (img.dataset.figmaInlined !== img.getAttribute('src')) void inline(img);
  });
}

export function initFigmaCapture() {
  if (!isFigmaMode()) return;
  document.documentElement.dataset.figma = 'true';
  // 遅延読み込みをやめて、画面外の画像も展開できるようにする
  const eager = () => document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((i) => (i.loading = 'eager'));
  const tick = () => {
    eager();
    scan();
  };
  new MutationObserver(tick).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  tick();
}

/** キャプチャ前の確認用：未展開の SVG 画像が残っていないか */
export const pendingSvgImages = () =>
  Array.from(document.querySelectorAll<HTMLImageElement>('img[src$=".svg"]')).filter((i) => i.dataset.figmaInlined !== i.getAttribute('src') || i.style.display !== 'none').length;

declare global {
  interface Window {
    __figmaPending?: () => number;
  }
}
window.__figmaPending = pendingSvgImages;
