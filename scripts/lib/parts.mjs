// =====================================================================
//  MIZUHA（瑞葉）ビジュアルアイデンティティ — 共通SVGパーツ  v2
//  Art direction: "Japanese Beauty Editorial"
//  生成り・練色の紙面に、紅樺（バーントローズ）と胡桃色（ソフトブラウン）。
//  すべてオリジナルのベクター描画（外部素材・実在ブランドのロゴは不使用）。
// =====================================================================

export const MINCHO = "'Shippori Mincho','Noto Serif JP','Yu Mincho','YuMincho','Hiragino Mincho ProN',serif";
export const SANS = "'Noto Sans JP','Hiragino Kaku Gothic ProN','Yu Gothic','YuGothic','Meiryo',sans-serif";
export const EN = "'Cormorant Garamond','Garamond','Hoefler Text','Baskerville',serif";

/** 伝統色をベースにしたパレット（値は近似色） */
export const C = {
  kinari: '#FAF6EF', // 生成り … 基本の紙色
  neri: '#F1E8DA', // 練色 … 面・アーチ
  sand: '#E4D5C1', // 砂色 … 罫線・床面
  haizakura: '#EBD3CA', // 灰桜 … やわらかな面
  benikaba: '#B4675E', // 紅樺 … ブランドの主役色
  benitobi: '#9A4A41', // 紅鳶 … 価格・セールの強調（生成り上でコントラスト比 約6:1）
  kurumi: '#A07D68', // 胡桃色 … 補助テキスト・線画
  kogecha: '#4A352C', // 焦茶 … 見出し・本文
  sage: '#9BA48A', // 成分（ツボクサ）のみに使う差し色
};

/** 各SVGで使う定義（グラデーション・紙の質感・ぼかし） */
export const defs = `
<defs>
  <linearGradient id="glassBlush" x1="0" x2="1">
    <stop offset="0" stop-color="#d9b3a8"/><stop offset=".18" stop-color="#f3e2dc"/>
    <stop offset=".34" stop-color="#fbf1ed"/><stop offset=".62" stop-color="#ecd3cb"/>
    <stop offset="1" stop-color="#c99a8e"/>
  </linearGradient>
  <linearGradient id="liquidRose" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#e7bfb3" stop-opacity=".55"/><stop offset="1" stop-color="#c48577" stop-opacity=".8"/>
  </linearGradient>
  <linearGradient id="frostIvory" x1="0" x2="1">
    <stop offset="0" stop-color="#ddd2c4"/><stop offset=".2" stop-color="#f6f1ea"/>
    <stop offset=".38" stop-color="#fdfbf7"/><stop offset=".7" stop-color="#eee6db"/>
    <stop offset="1" stop-color="#cfc1af"/>
  </linearGradient>
  <linearGradient id="matteCocoa" x1="0" x2="1">
    <stop offset="0" stop-color="#3f2c24"/><stop offset=".3" stop-color="#6e5246"/>
    <stop offset=".45" stop-color="#7d6052"/><stop offset="1" stop-color="#36261f"/>
  </linearGradient>
  <linearGradient id="matteRose" x1="0" x2="1">
    <stop offset="0" stop-color="#8f4c44"/><stop offset=".3" stop-color="#bf7c72"/>
    <stop offset=".46" stop-color="#c98a80"/><stop offset="1" stop-color="#7e4039"/>
  </linearGradient>
  <linearGradient id="roseTop" x1="0" x2="1" y1="0" y2="1">
    <stop offset="0" stop-color="#d49a90"/><stop offset="1" stop-color="#b06a60"/>
  </linearGradient>
  <linearGradient id="ceramic" x1="0" x2="1">
    <stop offset="0" stop-color="#ded3c5"/><stop offset=".22" stop-color="#f8f4ee"/>
    <stop offset=".42" stop-color="#fffdfa"/><stop offset=".75" stop-color="#efe7dc"/>
    <stop offset="1" stop-color="#cdbfad"/>
  </linearGradient>
  <linearGradient id="wall" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#f6efe4"/><stop offset="1" stop-color="#eee3d3"/>
  </linearGradient>
  <linearGradient id="table" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#e6d8c5"/><stop offset="1" stop-color="#f2e9dc"/>
  </linearGradient>
  <linearGradient id="archFill" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#f3eadc"/><stop offset="1" stop-color="#e9dcc9"/>
  </linearGradient>
  <linearGradient id="swatchRose" x1="0" x2="1" y1="0" y2="1">
    <stop offset="0" stop-color="#f1d6cd"/><stop offset="1" stop-color="#d59c8f"/>
  </linearGradient>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="softer" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
  <filter id="hl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
  <!-- 紙の質感（ノイズ） -->
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 .29  0 0 0 0 .21  0 0 0 0 .17  0 0 0 .55 0"/>
  </filter>
</defs>`;

/** 数字はライニング数字に固定（Cormorant Garamond の既定はオールドスタイル数字のため。ブラウザ・Figmaで同じ見た目に） */
const lining = (body) => body.replace(/<text /g, '<text style="font-variant-numeric:lining-nums" ');

export const svg = (w, h, body, title = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">
<title>${title}</title>
${defs}
${lining(body)}
<rect width="${w}" height="${h}" filter="url(#grain)" opacity=".16" pointer-events="none"/>
</svg>
`;

const tr = (x, y, s = 1) => `translate(${x} ${y}) scale(${s})`;

/** テキスト */
export const t = (x, y, size, text, o = {}) => {
  const { fill = C.kogecha, w = 400, anchor = 'start', font = SANS, ls = 0, style = '', extra = '' } = o;
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${ls}"${style ? ` font-style="${style}"` : ''} ${extra}>${text}</text>`;
};

/** 縦書き（1文字ずつ配置。句読点は右上に寄せる） */
export const vtext = (x, y, size, text, o = {}) => {
  const { fill = C.kogecha, w = 500, font = MINCHO, gap = 1.12 } = o;
  return [...text]
    .map((ch, i) => {
      const punct = '、。'.includes(ch);
      const dx = punct ? size * 0.55 : 0;
      const dy = punct ? -size * 0.55 : 0;
      const isBar = ch === 'ー' || ch === '—';
      const cy = y + i * size * gap;
      return isBar
        ? `<line x1="${x}" x2="${x}" y1="${cy - size * 0.75}" y2="${cy - size * 0.15}" stroke="${fill}" stroke-width="${size * 0.07}"/>`
        : `<text x="${x + dx}" y="${cy + dy}" font-family="${font}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="middle">${ch}</text>`;
    })
    .join('');
};

/** 細い罫線 */
export const rule = (x1, y1, x2, y2, color = C.kurumi, w = 1, op = 0.6) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" opacity="${op}"/>`;

/* ------------------------------------------------------------------ */
/* ブランドマーク                                                      */
/* ------------------------------------------------------------------ */

/** 瑞葉の落款（角丸の朱印風マーク） */
export const seal = (x, y, size = 40, fill = C.benikaba) => `
<g transform="translate(${x} ${y})">
  <rect width="${size}" height="${size}" rx="${size * 0.14}" fill="${fill}"/>
  <rect x="${size * 0.07}" y="${size * 0.07}" width="${size * 0.86}" height="${size * 0.86}" rx="${size * 0.1}" fill="none" stroke="${C.kinari}" stroke-width="${size * 0.025}" opacity=".7"/>
  <text x="${size / 2}" y="${size * 0.46}" font-family="${MINCHO}" font-weight="700" font-size="${size * 0.36}" fill="${C.kinari}" text-anchor="middle">瑞</text>
  <text x="${size / 2}" y="${size * 0.84}" font-family="${MINCHO}" font-weight="700" font-size="${size * 0.36}" fill="${C.kinari}" text-anchor="middle">葉</text>
</g>`;

/** ワードマーク MIZUHA（字間を広げた欧文＋細罫） */
export const wordmark = (x, y, size = 28, fill = C.kogecha, anchor = 'middle') =>
  t(x, y, size, 'MIZUHA', { font: EN, w: 500, ls: size * 0.42, fill, anchor, extra: anchor === 'middle' ? `dx="${size * 0.21}"` : '' });

/* ------------------------------------------------------------------ */
/* 商品（プロポーション・質感を写真に近づけたボトル）                 */
/* ------------------------------------------------------------------ */

/** 接地影（商品の足元に落ちる影） */
export const contactShadow = (cx, y, w, op = 0.35) => `
<ellipse cx="${cx}" cy="${y}" rx="${w * 0.62}" ry="${w * 0.07}" fill="${C.kogecha}" opacity="${op * 0.5}" filter="url(#soft)"/>
<ellipse cx="${cx}" cy="${y}" rx="${w * 0.46}" ry="${w * 0.03}" fill="${C.kogecha}" opacity="${op}" filter="url(#hl)"/>`;

/** 美容液 30mL（スポイト）: 基準 200 × 440、底辺 y=436 */
export const serum = (x, y, s = 1) => `
<g transform="${tr(x, y, s)}">
  <!-- ガラスボトル（なで肩） -->
  <path d="M78 140 C78 160 34 162 26 190 L26 410 Q26 436 52 436 L148 436 Q174 436 174 410 L174 190 C166 162 122 160 122 140 Z" fill="url(#glassBlush)"/>
  <path d="M32 216 Q100 206 168 216 L168 408 Q168 428 148 428 L52 428 Q32 428 32 408 Z" fill="url(#liquidRose)"/>
  <path d="M32 216 Q100 206 168 216" fill="none" stroke="#fff" stroke-width="1.5" opacity=".5"/>
  <!-- スポイトのガラス管 -->
  <rect x="94" y="136" width="12" height="270" rx="6" fill="#fff" opacity=".28"/>
  <rect x="97" y="140" width="3" height="262" rx="1.5" fill="#fff" opacity=".5"/>
  <!-- ラベル（紙） -->
  <rect x="46" y="246" width="108" height="132" fill="${C.kinari}" opacity=".96"/>
  ${seal(91, 258, 18)}
  ${t(100, 304, 17, 'MIZUHA', { font: EN, w: 600, ls: 5.5, anchor: 'middle', extra: 'dx="2.7"' })}
  ${rule(80, 314, 120, 314, C.benikaba, 0.8, 0.9)}
  ${t(100, 332, 10.5, 'Moist Repair Serum', { font: EN, style: 'italic', anchor: 'middle', fill: C.kurumi })}
  ${t(100, 350, 7.5, 'モイストリペア セラム', { font: MINCHO, anchor: 'middle', fill: C.kurumi })}
  ${t(100, 368, 8, '30 mL', { font: EN, anchor: 'middle', fill: C.kurumi, ls: 1 })}
  <!-- ハイライト・反射 -->
  <path d="M38 200 C36 260 36 360 40 414" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75" filter="url(#hl)"/>
  <path d="M164 206 C166 280 166 360 163 410" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".45"/>
  <path d="M40 430 Q100 438 160 430" stroke="#fff" stroke-width="3" fill="none" opacity=".5" filter="url(#hl)"/>
  <!-- ネックとカラー（リブ入りのマットブラウン） -->
  <rect x="80" y="128" width="40" height="16" fill="url(#glassBlush)"/>
  <rect x="64" y="70" width="72" height="62" rx="4" fill="url(#matteCocoa)"/>
  ${Array.from({ length: 11 }, (_, i) => `<line x1="${69 + i * 6.2}" x2="${69 + i * 6.2}" y1="74" y2="128" stroke="#fff" stroke-width=".8" opacity=".09"/>`).join('')}
  <rect x="64" y="124" width="72" height="8" fill="#000" opacity=".18"/>
  <!-- ゴムのスポイト -->
  <path d="M78 74 L78 34 Q78 2 100 2 Q122 2 122 34 L122 74 Z" fill="url(#matteCocoa)"/>
  <path d="M86 18 Q88 8 96 6" stroke="#fff" stroke-width="2.5" fill="none" opacity=".25" stroke-linecap="round"/>
</g>`;

/** 化粧水 150mL: 基準 180 × 480、底辺 y=476 */
export const lotion = (x, y, s = 1) => `
<g transform="${tr(x, y, s)}">
  <path d="M64 108 C64 132 14 134 14 168 L14 452 Q14 476 38 476 L142 476 Q166 476 166 452 L166 168 C166 134 116 132 116 108 Z" fill="url(#frostIvory)"/>
  <!-- 直接印刷の文字（シルク印刷風） -->
  ${seal(80, 222, 20)}
  ${t(90, 280, 20, 'MIZUHA', { font: EN, w: 600, ls: 6.5, anchor: 'middle', extra: 'dx="3.2"' })}
  ${rule(66, 293, 114, 293, C.benikaba, 0.8, 0.9)}
  ${t(90, 314, 11.5, 'Moist Lotion', { font: EN, style: 'italic', anchor: 'middle', fill: C.kurumi })}
  ${t(90, 334, 8.5, 'モイスト ローション', { font: MINCHO, anchor: 'middle', fill: C.kurumi })}
  ${t(90, 444, 9, '150 mL', { font: EN, anchor: 'middle', fill: C.kurumi, ls: 1 })}
  <path d="M26 176 C24 260 24 380 28 456" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".85" filter="url(#hl)"/>
  <path d="M156 180 C158 280 158 380 155 452" stroke="#fff" stroke-width="2.5" fill="none" opacity=".4"/>
  <!-- マットなローズのキャップ -->
  <rect x="58" y="96" width="64" height="16" fill="url(#frostIvory)"/>
  <rect x="50" y="2" width="80" height="98" rx="6" fill="url(#matteRose)"/>
  <rect x="50" y="2" width="80" height="6" rx="3" fill="#fff" opacity=".18"/>
  <rect x="50" y="92" width="80" height="8" fill="#000" opacity=".15"/>
</g>`;

/** クリーム 50g（ジャー）: 基準 260 × 210、底辺 y=204 */
export const cream = (x, y, s = 1) => `
<g transform="${tr(x, y, s)}">
  <path d="M14 96 L14 186 A116 18 0 0 0 246 186 L246 96 Z" fill="url(#ceramic)"/>
  ${t(130, 146, 21, 'MIZUHA', { font: EN, w: 600, ls: 7, anchor: 'middle', extra: 'dx="3.5"' })}
  ${rule(108, 158, 152, 158, C.benikaba, 0.8, 0.9)}
  ${t(130, 177, 11, 'Moist Cream  ·  50 g', { font: EN, style: 'italic', anchor: 'middle', fill: C.kurumi })}
  <path d="M26 104 C24 130 24 160 28 190" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85" filter="url(#hl)"/>
  <!-- 蓋：側面と天面（楕円で奥行きを表現） -->
  <path d="M6 40 L6 92 A124 16 0 0 0 254 92 L254 40 Z" fill="url(#matteRose)"/>
  <path d="M6 92 A124 16 0 0 0 254 92" fill="none" stroke="#000" stroke-width="3" opacity=".12"/>
  <ellipse cx="130" cy="40" rx="124" ry="20" fill="url(#roseTop)"/>
  <ellipse cx="130" cy="40" rx="118" ry="17" fill="none" stroke="#fff" stroke-width="1" opacity=".3"/>
  ${seal(118, 30, 24, C.benitobi)}
</g>`;

/* ------------------------------------------------------------------ */
/* 独自のグラフィック要素                                              */
/* ------------------------------------------------------------------ */

/** ツボクサ（CICA）の葉 — 配合成分そのものをモチーフにした線画
 *  style: 'line'（線画）| 'fill'（実物の葉）| 'shadow'（木漏れ日の影） */
export const leaf = (x, y, s = 1, rot = 0, style = 'line') => {
  const shape = 'M0 -6 C-8 2 -40 -4 -46 -38 C-52 -74 -22 -94 0 -90 C22 -94 52 -74 46 -38 C40 -4 8 2 0 -6 Z';
  const veins = [-150, -120, -90, -60, -30]
    .map((a) => {
      const r = (a * Math.PI) / 180;
      return `M0 -6 L${(Math.cos(r) * 40).toFixed(1)} ${(-6 + Math.sin(r) * 40 * 1.05).toFixed(1)}`;
    })
    .join(' ');
  const scallop = Array.from({ length: 9 }, (_, i) => {
    const a = ((-200 + i * 27.5) * Math.PI) / 180;
    return `<circle cx="${(Math.cos(a) * 44).toFixed(1)}" cy="${(-44 + Math.sin(a) * 46).toFixed(1)}" r="2.2"/>`;
  }).join('');
  if (style === 'shadow') {
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="${shape}"/><path d="M0 -6 C2 30 8 70 18 120" stroke-width="5" fill="none"/></g>`;
  }
  if (style === 'fill') {
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M0 -6 C2 30 8 70 18 120" stroke="#7f8a6d" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="${shape}" fill="${C.sage}"/>
      <path d="${shape}" fill="#fff" opacity=".12" transform="translate(-6 -4) scale(.82)"/>
      <path d="${veins}" stroke="#e9ecdf" stroke-width="1.6" fill="none" opacity=".75"/>
    </g>`;
  }
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="none" stroke="${C.kurumi}" stroke-width="${1.3 / s}" stroke-linecap="round">
    <path d="M0 -6 C2 30 8 70 18 120"/><path d="${shape}"/><path d="${veins}" opacity=".7"/>
    <g fill="${C.kurumi}" stroke="none" opacity=".35">${scallop}</g>
  </g>`;
};

/** 木漏れ日の影 — 葉の影を壁に落として「撮影されたスチール」の空気感をつくる */
export const leafShadows = (x, y, s = 1, op = 0.08) => `
<g transform="translate(${x} ${y}) scale(${s})" fill="${C.kogecha}" stroke="${C.kogecha}" opacity="${op}" filter="url(#softer)">
  ${leaf(0, 0, 1.6, -28, 'shadow')}${leaf(120, 40, 1.3, 18, 'shadow')}${leaf(60, 170, 1.5, -8, 'shadow')}
  ${leaf(220, 150, 1.1, 40, 'shadow')}${leaf(-60, 200, 1.2, -50, 'shadow')}
  <path d="M-120 330 C 0 250 140 230 300 300" stroke-width="10" fill="none"/>
</g>`;

/** ツボクサの小枝（線画） */
export const sprig = (x, y, s = 1, rot = 0) => `
<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M0 0 C30 -60 70 -120 140 -170" fill="none" stroke="${C.kurumi}" stroke-width="1.3" stroke-linecap="round"/>
  ${leaf(36, -58, 0.55, -40)}${leaf(78, -112, 0.7, 10)}${leaf(132, -160, 0.6, 50)}${leaf(18, -20, 0.45, -80)}
</g>`;

/** アーチの窓枠（商品の背景） */
export const arch = (x, y, w, h, fill = 'url(#archFill)', stroke = '') => {
  const r = w / 2;
  return `<path d="M${x} ${y + h} L${x} ${y + r} A${r} ${r} 0 0 1 ${x + w} ${y + r} L${x + w} ${y + h} Z" fill="${fill}" ${stroke ? `stroke="${stroke}" stroke-width="1"` : ''}/>`;
};

/** 美容液のテクスチャ（とろみのある一滴をのばした跡） */
export const serumSwatch = (x, y, s = 1) => `
<g transform="${tr(x, y, s)}">
  <path d="M-70 4 C-60 -18 -10 -22 30 -14 C70 -8 92 6 80 18 C66 32 10 26 -30 24 C-62 22 -78 18 -70 4 Z" fill="url(#swatchRose)" opacity=".85"/>
  <path d="M-52 2 C-30 -10 20 -12 56 -2" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round" filter="url(#hl)"/>
  <circle cx="104" cy="10" r="9" fill="url(#swatchRose)"/><circle cx="101" cy="7" r="2.5" fill="#fff" opacity=".8"/>
  <circle cx="126" cy="2" r="5" fill="url(#swatchRose)"/>
</g>`;

/** クリームのテクスチャ（ヘラでとった跡） */
export const creamSwatch = (x, y, s = 1) => `
<g transform="${tr(x, y, s)}">
  <path d="M-80 10 C-70 -20 -20 -26 20 -18 C60 -10 86 -2 84 12 C82 26 30 30 -20 28 C-60 26 -86 24 -80 10 Z" fill="#fbf7f1"/>
  <path d="M-60 6 C-30 -12 30 -12 70 4" stroke="#e7dccd" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M-50 16 C-20 4 30 4 64 14" stroke="#efe6da" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M-70 4 C-40 -14 20 -16 60 -6" stroke="#fff" stroke-width="2" fill="none" opacity=".9"/>
</g>`;

/** 撮影セット（壁＋テーブル）— 商品写真のような背景 */
export const studio = (w, h, horizon, shadowsAt = null) => `
<rect width="${w}" height="${horizon}" fill="url(#wall)"/>
${shadowsAt ? leafShadows(shadowsAt[0], shadowsAt[1], shadowsAt[2] ?? 1, shadowsAt[3] ?? 0.12) : ''}
<rect y="${horizon}" width="${w}" height="${h - horizon}" fill="url(#table)"/>
<rect y="${horizon}" width="${w}" height="2" fill="#fff" opacity=".6"/>`;

/** 雑誌の柱（ノンブル・号数） */
export const folio = (x, y, text, anchor = 'start', fill = C.kurumi) =>
  t(x, y, 13, text, { font: EN, ls: 3, fill, anchor, style: 'italic' });

/** トンボ風のコーナーマーク（紙面の端の印） */
export const corners = (x, y, w, h, len = 14, color = C.kurumi) => `
<g stroke="${color}" stroke-width="1" opacity=".55" fill="none">
  <path d="M${x} ${y + len} V${y} H${x + len}"/><path d="M${x + w - len} ${y} H${x + w} V${y + len}"/>
  <path d="M${x} ${y + h - len} V${y + h} H${x + len}"/><path d="M${x + w - len} ${y + h} H${x + w} V${y + h - len}"/>
</g>`;
