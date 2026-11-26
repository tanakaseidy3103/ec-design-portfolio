// =====================================================================
//  各制作物のSVGシーン定義  v2 — "Japanese Beauty Editorial"
//  ・美容誌の誌面のような余白と縦書き、明朝の見出し
//  ・ただしECとして「割引率 → 価格 → 期間 → 行動」の優先順位は崩さない
// =====================================================================
import {
  MINCHO, SANS, EN, C, svg, t, vtext, rule, seal, wordmark, serum, lotion, cream, contactShadow,
  leaf, leafShadows, sprig, arch, serumSwatch, creamSwatch, studio, folio, corners,
} from './parts.mjs';

const PERIOD = '12/4(金)20:00 〜 12/11(金)1:59';
const KICKER = 'うるおいを纏う、冬の七日間。';
const VERT = '季節を越えて、満ちる肌へ。';

/** 「最大40%OFF」— 欧文セリフの大きな数字で、誌面らしさと訴求力を両立 */
const bigOff = (x, y, size, color = C.benitobi, anchor = 'middle', jpColor = color) => `
<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}">
  <tspan font-family="${MINCHO}" font-weight="600" font-size="${size * 0.16}" fill="${jpColor}">最大</tspan><tspan font-family="${EN}" font-weight="500" font-size="${size}" dx="${size * 0.02}">40</tspan><tspan font-family="${EN}" font-weight="500" font-size="${size * 0.42}">%</tspan><tspan font-family="${SANS}" font-weight="700" font-size="${size * 0.17}" dx="${size * 0.04}" letter-spacing="${size * 0.01}">OFF</tspan>
</text>`;

/* ------------------------------------------------------------------ */
/* 01 販促バナー                                                       */
/* ------------------------------------------------------------------ */

export const bannerPc = () =>
  svg(1200, 480, `
  <rect width="1200" height="480" fill="${C.kinari}"/>

  <!-- A: コピー -->
  ${folio(56, 58, 'Winter Issue  —  Vol. 12')}
  ${rule(56, 74, 410, 74)}
  ${t(56, 126, 19, KICKER, { font: MINCHO, w: 500, fill: C.benikaba, ls: 1 })}
  ${t(50, 210, 68, '冬の保湿', { font: MINCHO, w: 600, ls: 4 })}
  ${t(50, 288, 68, 'フェア', { font: MINCHO, w: 600, ls: 4 })}
  <rect x="56.5" y="330.5" width="72" height="25" fill="none" stroke="${C.benikaba}"/>
  ${t(92.5, 348, 12.5, '開催期間', { fill: C.benikaba, w: 700, anchor: 'middle', ls: 1 })}
  ${t(142, 349, 18, PERIOD, { w: 500 })}
  ${t(56, 448, 11, '※割引率は当店通常価格比。ポイント10倍はエントリーが必要です。', { fill: C.kurumi })}

  <!-- B: 商品（アーチの窓） -->
  ${arch(480, 34, 320, 446)}
  ${leafShadows(560, 90, 0.9, 0.08)}
  <rect x="480" y="430" width="320" height="50" fill="url(#table)"/>
  ${vtext(456, 92, 15, VERT, { fill: C.kurumi })}
  ${contactShadow(554, 430, 108)}${lotion(500, 144, 0.6)}
  ${contactShadow(656, 432, 136)}${serum(588, 136, 0.68)}
  ${contactShadow(741, 452, 130, 0.3)}${cream(676, 350, 0.5)}
  ${sprig(462, 478, 0.72, 4)}

  <!-- C: 価格パネル -->
  <rect x="826" width="374" height="480" fill="${C.benikaba}"/>
  ${corners(846, 20, 334, 440, 14, C.kinari)}
  ${t(1013, 72, 14, 'Limited Offer', { font: EN, style: 'italic', ls: 4, fill: C.kinari, anchor: 'middle' })}
  ${bigOff(1013, 268, 176, C.kinari, 'middle', C.kinari)}
  ${rule(876, 312, 1150, 312, C.kinari, 1, 0.5)}
  ${t(944, 352, 13, 'ポイント', { fill: C.kinari, anchor: 'middle', ls: 2 })}
  <text x="944" y="402" text-anchor="middle" fill="${C.kinari}"><tspan font-family="${EN}" font-size="50" font-weight="500">10</tspan><tspan font-family="${MINCHO}" font-size="24" font-weight="600">倍</tspan></text>
  ${rule(1013, 336, 1013, 410, C.kinari, 1, 0.5)}
  ${t(1082, 352, 13, '期間中', { fill: C.kinari, anchor: 'middle', ls: 2 })}
  ${t(1082, 396, 25, '全品送料無料', { font: MINCHO, w: 600, fill: C.kinari, anchor: 'middle' })}
  ${t(1180, 466, 10.5, '※画像はイメージです', { fill: C.kinari, anchor: 'end', extra: 'opacity=".8"' })}
  `, '冬の保湿フェア 最大40%OFF バナー（PC用 1200×480）');

export const bannerSp = () =>
  svg(750, 1280, `
  <rect width="750" height="1280" fill="${C.kinari}"/>
  ${wordmark(375, 72, 30)}
  ${folio(375, 102, 'Winter Issue  —  Vol. 12', 'middle')}
  ${rule(60, 126, 690, 126)}
  ${t(375, 188, 26, KICKER, { font: MINCHO, w: 500, fill: C.benikaba, anchor: 'middle', ls: 1 })}
  ${t(375, 290, 84, '冬の保湿フェア', { font: MINCHO, w: 600, anchor: 'middle', ls: 2 })}

  ${arch(175, 330, 400, 440)}
  ${leafShadows(300, 400, 1, 0.08)}
  <rect x="175" y="700" width="400" height="70" fill="url(#table)"/>
  ${vtext(112, 372, 22, VERT, { fill: C.kurumi })}
  ${seal(606, 344, 48)}
  ${contactShadow(278, 700, 126)}${lotion(215, 367, 0.7)}
  ${contactShadow(394, 702, 152)}${serum(318, 371, 0.76)}
  ${contactShadow(502, 722, 156, 0.3)}${cream(424, 600, 0.6)}
  ${sprig(560, 790, 0.75, -6)}
  ${rule(60, 770, 690, 770)}

  ${bigOff(375, 950, 230)}
  <rect x="60" y="985" width="306" height="66" fill="${C.benikaba}"/>
  ${t(213, 1029, 28, 'ポイント10倍', { font: MINCHO, w: 600, fill: C.kinari, anchor: 'middle' })}
  <rect x="384.5" y="985.5" width="305" height="65" fill="none" stroke="${C.kogecha}"/>
  ${t(537, 1029, 28, '全品送料無料', { font: MINCHO, w: 600, anchor: 'middle' })}
  ${t(375, 1096, 15, '開 催 期 間', { fill: C.benikaba, w: 700, anchor: 'middle', ls: 2 })}
  ${t(375, 1136, 29, PERIOD, { w: 500, anchor: 'middle' })}
  <rect x="135" y="1160" width="480" height="68" fill="${C.kogecha}"/>
  ${t(352, 1204, 24, 'セール会場はこちら', { fill: C.kinari, w: 700, anchor: 'middle', ls: 2 })}
  <path d="M478 1194 H528 M518 1186 L528 1194 L518 1202" stroke="${C.kinari}" stroke-width="2" fill="none"/>
  ${t(375, 1262, 15, '※割引率は当店通常価格比。ポイント10倍は要エントリー。※画像はイメージです', { fill: C.kurumi, anchor: 'middle' })}
  `, '冬の保湿フェア 最大40%OFF バナー（スマートフォン用 750×1280）');

export const bannerCoupon = () =>
  svg(960, 300, `
  <rect width="960" height="300" fill="${C.kinari}"/>
  ${corners(16, 16, 928, 268)}
  ${folio(48, 66, 'Members Coupon', 'start', C.benikaba)}
  ${t(46, 120, 34, '冬の保湿フェア', { font: MINCHO, w: 600, ls: 2 })}
  ${t(46, 164, 34, '限定クーポン', { font: MINCHO, w: 600, ls: 2 })}
  ${t(48, 206, 15, '3,980円(税込)以上のご購入で使える', { w: 500 })}
  <rect x="48.5" y="222.5" width="124" height="25" fill="none" stroke="${C.benikaba}"/>
  ${t(110.5, 240, 12.5, '先着500名様限定', { w: 700, fill: C.benikaba, anchor: 'middle' })}
  ${t(48, 272, 11, '※お一人様1回限り。12/11(金)1:59まで。', { fill: C.kurumi })}
  ${sprig(318, 286, 0.5, 8)}

  <rect x="420" y="40" width="350" height="220" fill="${C.haizakura}"/>
  <rect x="770" y="40" width="142" height="220" fill="${C.benitobi}"/>
  <rect x="432.5" y="52.5" width="325" height="195" fill="none" stroke="${C.benikaba}" opacity=".45"/>
  <circle cx="770" cy="40" r="14" fill="${C.kinari}"/><circle cx="770" cy="260" r="14" fill="${C.kinari}"/>
  <line x1="770" x2="770" y1="62" y2="238" stroke="${C.kinari}" stroke-width="2" stroke-dasharray="3 6"/>
  ${t(595, 92, 15, 'Coupon', { font: EN, style: 'italic', ls: 4, fill: C.benikaba, anchor: 'middle' })}
  <text x="595" y="192" text-anchor="middle" fill="${C.benitobi}"><tspan font-family="${EN}" font-weight="500" font-size="100">1,000</tspan><tspan font-family="${MINCHO}" font-weight="600" font-size="34" dx="4">円</tspan><tspan font-family="${SANS}" font-weight="700" font-size="24" dx="2">OFF</tspan></text>
  ${t(595, 230, 12.5, 'お会計時に自動適用', { fill: C.kurumi, anchor: 'middle', ls: 1 })}
  ${t(841, 138, 20, 'クーポンを', { font: MINCHO, w: 600, fill: C.kinari, anchor: 'middle' })}
  ${t(841, 166, 20, '獲得する', { font: MINCHO, w: 600, fill: C.kinari, anchor: 'middle' })}
  <path d="M818 198 H864 M855 191 L864 198 L855 205" stroke="${C.kinari}" stroke-width="2" fill="none"/>
  `, '1,000円OFFクーポン バナー（960×300）');

/* ------------------------------------------------------------------ */
/* 02 商品画像                                                         */
/* ------------------------------------------------------------------ */

// 1枚目：文字を入れない「撮影スチール」風。成分のツボクサと美容液のテクスチャを小物に
export const productMain = () =>
  svg(1200, 1200, `
  ${studio(1200, 1200, 860, [700, 80, 1.7, 0.09])}
  ${leaf(250, 1090, 1.05, -72, 'fill')}${leaf(330, 1130, 0.75, -18, 'fill')}
  ${serumSwatch(890, 1062, 1.5)}
  ${contactShadow(600, 1000, 350, 0.4)}
  ${serum(425, 237, 1.75)}
  `, 'MIZUHA モイストリペア セラム 30mL 商品画像（メイン）');

// 2枚目：誌面の見開き風。写真＋価格のコラム
export const productSale = () =>
  svg(1200, 1200, `
  <rect width="1200" height="1200" fill="${C.kinari}"/>
  <rect width="620" height="1040" fill="url(#wall)"/>
  ${leafShadows(380, 80, 1.3, 0.08)}
  <rect y="820" width="620" height="220" fill="url(#table)"/>
  <rect y="820" width="620" height="2" fill="#fff" opacity=".6"/>
  ${leaf(120, 990, 0.8, -60, 'fill')}
  ${contactShadow(310, 960, 290, 0.4)}${serum(165, 328, 1.45)}
  ${seal(48, 48, 56)}

  ${folio(680, 120, 'Winter Issue  —  Vol. 12')}
  ${rule(680, 140, 1140, 140)}
  ${t(676, 216, 48, '冬の保湿フェア', { font: MINCHO, w: 600, ls: 2 })}
  ${t(680, 272, 32, '期間限定価格', { font: MINCHO, w: 600, fill: C.benikaba, ls: 4 })}
  <rect x="680" y="318" width="178" height="62" fill="${C.benitobi}"/>
  ${t(769, 362, 34, '30%OFF', { fill: C.kinari, w: 700, anchor: 'middle' })}
  ${t(680, 452, 24, '当店通常価格', { fill: C.kurumi, w: 500 })}
  ${t(680, 496, 30, '4,980円(税込)', { fill: C.kurumi, w: 500 })}
  ${rule(676, 486, 862, 486, C.kurumi, 2.5, 0.9)}
  <text x="672" y="662" fill="${C.benitobi}" font-family="${SANS}" font-weight="700"><tspan font-size="150" letter-spacing="-4">3,480</tspan><tspan font-size="48" dx="6">円</tspan></text>
  ${t(1140, 706, 24, '(税込)', { fill: C.benitobi, w: 500, anchor: 'end' })}
  ${rule(680, 744, 1140, 744)}
  ${['全品送料無料', 'ポイント10倍（要エントリー）', '2本セットなら1本あたり3,290円']
    .map((s, i) => `<rect x="682" y="${786 + i * 62}" width="10" height="10" fill="${C.benikaba}" transform="rotate(45 687 ${791 + i * 62})"/>${t(712, 800 + i * 62, 28, s, { w: 500 })}`)
    .join('')}
  <rect y="1040" width="1200" height="160" fill="${C.kogecha}"/>
  ${t(600, 1098, 18, '開 催 期 間', { fill: C.haizakura, w: 700, anchor: 'middle', ls: 4 })}
  ${t(600, 1154, 42, PERIOD, { fill: C.kinari, w: 500, anchor: 'middle' })}
  `, '期間限定価格 3,480円 30%OFF 販促画像');

const sup = (s) => `<tspan font-size="0.45em" baseline-shift="super">${s}</tspan>`;

/** 成分を表す小さなイラスト（円の中に描く） */
const motif = {
  hyaluronic: `
    <g fill="none" stroke="${C.benikaba}" stroke-width="2">
      <path d="M-18 -46 C-6 -28 2 -18 2 -6 A20 20 0 0 1 -38 -6 C-38 -18 -30 -28 -18 -46 Z"/>
      <path d="M22 -20 C30 -8 36 0 36 8 A14 14 0 0 1 8 8 C8 0 14 -8 22 -20 Z"/>
      <path d="M-2 18 C4 26 8 32 8 37 A9 9 0 0 1 -10 37 C-10 32 -6 26 -2 18 Z"/>
    </g>`,
  ceramide: `
    <g stroke-linecap="round">
      ${[-30, -12, 6, 24].map((y, i) => `<line x1="-44" x2="44" y1="${y}" y2="${y}" stroke="${C.kurumi}" stroke-width="7" opacity="${0.35 + i * 0.12}"/>`).join('')}
      ${[-21, -3, 15].map((y) => `<path d="M-40 ${y} q10 -4 20 0 t20 0 t20 0 t20 0" fill="none" stroke="${C.benikaba}" stroke-width="1.6"/>`).join('')}
    </g>`,
  squalane: `
    <circle cx="-6" cy="0" r="30" fill="url(#swatchRose)" opacity=".9"/>
    <circle cx="-16" cy="-10" r="8" fill="#fff" opacity=".7"/>
    <circle cx="30" cy="22" r="11" fill="url(#swatchRose)" opacity=".8"/>`,
  centella: leaf(0, 10, 0.42, -12, 'fill'),
  free: leaf(-4, 20, 0.52, -14, 'line'),
};

export const productBenefits = () => {
  const rows = [
    {
      title: `3種のヒアルロン酸${sup('※1')}を配合`,
      lines: [`分子サイズの異なる3種が、角層${sup('※3')}のすみずみまで`, 'うるおいを届け、乾燥しにくい肌へ。'],
      m: motif.hyaluronic,
    },
    {
      title: `ヒト型セラミド${sup('※2')}で守る`,
      lines: ['肌本来のうるおいを守る力をサポートし、', '季節の変わり目もすこやかな肌に。'],
      m: motif.ceramide,
    },
    {
      title: '肌を想う、5つのフリー処方',
      lines: ['無香料・無着色・パラベン・アルコール・鉱物油', `フリー。敏感に傾きがちな肌にも${sup('※4')}。`],
      m: motif.free,
    },
  ];
  return svg(1200, 1200, `
  <rect width="1200" height="1200" fill="${C.kinari}"/>
  ${folio(80, 98, 'Feature  —  No. 01')}
  ${t(76, 186, 60, 'うるおいが続く、', { font: MINCHO, w: 600, ls: 2 })}
  ${t(76, 266, 60, '三つの理由。', { font: MINCHO, w: 600, ls: 2 })}
  ${serumSwatch(960, 190, 1.6)}
  ${rows
    .map((r, i) => {
      const y = 330 + i * 240;
      return `
    ${rule(80, y, 1120, y)}
    ${t(80, y + 150, 120, `0${i + 1}`, { font: EN, w: 500, fill: C.benikaba })}
    <text x="270" y="${y + 92}" font-family="${MINCHO}" font-weight="600" font-size="40" fill="${C.kogecha}" letter-spacing="1">${r.title}</text>
    ${r.lines.map((l, j) => `<text x="272" y="${y + 146 + j * 38}" font-family="${SANS}" font-size="24" fill="${C.kogecha}">${l}</text>`).join('')}
    <g transform="translate(1030 ${y + 120})"><circle r="88" fill="${C.neri}"/>${r.m}</g>`;
    })
    .join('')}
  ${rule(80, 1050, 1120, 1050)}
  ${t(80, 1096, 16, '※1 ヒアルロン酸Na、加水分解ヒアルロン酸、アセチルヒアルロン酸Na（すべて保湿成分）　※2 セラミドNP、セラミドAP（保湿成分）', { fill: C.kurumi })}
  ${t(80, 1126, 16, '※3 角層まで　※4 すべての方に皮膚刺激やアレルギーが起きないというわけではありません。', { fill: C.kurumi })}
  `, 'うるおいが続く三つの理由 インフォグラフィック');
};

const specimen = (cx, cy, name, role, d1, d2, m) => `
  <g transform="translate(${cx} ${cy})"><circle r="62" fill="${C.neri}"/>${m}</g>
  ${t(cx, cy + 116, 34, name, { font: MINCHO, w: 600, anchor: 'middle' })}
  ${t(cx, cy + 148, 16, role, { fill: C.benikaba, w: 700, anchor: 'middle', ls: 4 })}
  ${t(cx, cy + 186, 20, d1, { anchor: 'middle' })}
  ${t(cx, cy + 216, 20, d2, { anchor: 'middle' })}`;

export const productIngredients = () =>
  svg(1200, 1200, `
  <rect width="1200" height="1200" fill="${C.kinari}"/>
  ${folio(600, 92, 'Ingredients', 'middle')}
  ${t(600, 162, 52, '肌のための、四つの素材。', { font: MINCHO, w: 600, anchor: 'middle', ls: 2 })}
  ${arch(430, 230, 340, 750)}
  ${leafShadows(500, 300, 1.05, 0.1)}
  <rect x="430" y="900" width="340" height="80" fill="url(#table)"/>
  ${contactShadow(600, 920, 240, 0.4)}${serum(480, 397, 1.2)}
  <g stroke="${C.kurumi}" stroke-width="1" stroke-dasharray="2 5" opacity=".8">
    <line x1="300" y1="300" x2="470" y2="420"/><line x1="900" y1="300" x2="730" y2="420"/>
    <line x1="300" y1="610" x2="470" y2="660"/><line x1="900" y1="610" x2="730" y2="660"/>
  </g>
  ${specimen(230, 300, 'ヒアルロン酸', '保湿成分', '角層に水分を', '抱え込みキープ', motif.hyaluronic)}
  ${specimen(970, 300, 'セラミド', '保湿成分', '乾燥から肌を守り', 'なめらかに', motif.ceramide)}
  ${specimen(230, 610, 'スクワラン', 'エモリエント', '油分のヴェールで', 'うるおいを守る', motif.squalane)}
  ${specimen(970, 610, 'ツボクサエキス', '整肌成分', '肌をすこやかに', 'ととのえる', motif.centella)}
  ${rule(80, 980, 1120, 980)}
  ${t(600, 1042, 26, '五つのフリー処方', { font: MINCHO, w: 600, anchor: 'middle', ls: 2 })}
  ${rule(100, 1074, 1100, 1074)}${rule(100, 1150, 1100, 1150)}
  ${['無香料', '無着色', 'パラベンフリー', 'アルコールフリー', '鉱物油フリー']
    .map((s, i) => `${i ? rule(100 + i * 200, 1090, 100 + i * 200, 1134) : ''}${t(200 + i * 200, 1121, 22, s, { w: 500, anchor: 'middle' })}`)
    .join('')}
  `, '肌のための四つの素材 成分紹介');

const stepCol = (x, n, title, lines, illus) => `
  ${arch(x, 290, 320, 420)}
  <rect x="${x}" y="640" width="320" height="70" fill="url(#table)"/>
  ${illus}
  ${t(x + 6, 790, 104, String(n), { font: EN, w: 500, fill: C.benikaba })}
  ${t(x + 76, 768, 27, title, { font: MINCHO, w: 600 })}
  ${lines.map((l, i) => t(x + 78, 812 + i * 34, 21, l)).join('')}`;

export const productHowto = () =>
  svg(1200, 1200, `
  <rect width="1200" height="1200" fill="${C.kinari}"/>
  ${folio(80, 98, 'How to use')}
  ${t(76, 172, 56, '朝と夜、三つのステップ。', { font: MINCHO, w: 600, ls: 2 })}
  ${t(80, 226, 23, '洗顔後、化粧水のあとにお使いください。', { fill: C.kurumi })}
  ${stepCol(80, 1, '化粧水でととのえる', ['洗顔後、化粧水で', '肌をととのえます。'],
    `${contactShadow(240, 660, 118)}${lotion(184, 368, 0.62)}${sprig(300, 700, 0.5, 6)}`)}
  ${stepCol(440, 2, '1〜2滴を手のひらへ', ['スポイトで1〜2滴を', '手のひらに取ります。'],
    `<g transform="rotate(-14 600 460)">${serum(548, 330, 0.5)}</g>
     <path d="M606 576 C612 586 615 592 615 597 A8 8 0 0 1 599 597 C599 592 601 586 606 576 Z" fill="${C.benikaba}" opacity=".75"/>
     <path d="M612 612 C616 619 618 623 618 626 A5.5 5.5 0 0 1 607 626 C607 623 609 619 612 612 Z" fill="${C.benikaba}" opacity=".6"/>
     ${serumSwatch(590, 672, 0.75)}`)}
  ${stepCol(800, 3, '顔全体になじませる', ['顔全体にやさしく広げ、', '手のひらで包み込むように', 'なじませます。'],
    `<g transform="translate(960 470)" fill="none" stroke="${C.kurumi}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <!-- 頬のうるおい（ぼかした灰桜） -->
      <ellipse cx="-34" cy="38" rx="20" ry="13" fill="${C.haizakura}" stroke="none" opacity=".9" filter="url(#hl)"/>
      <ellipse cx="34" cy="38" rx="20" ry="13" fill="${C.haizakura}" stroke="none" opacity=".9" filter="url(#hl)"/>
      <!-- 輪郭・首・肩（一筆描き風） -->
      <path d="M-58 -6 C-60 52 -30 96 0 98 C30 96 60 52 58 -6"/>
      <path d="M-20 94 L-22 130 C-50 138 -88 146 -112 170 M20 94 L22 130 C50 138 88 146 112 170"/>
      <!-- 髪：センター分けで肩へ流れる -->
      <path d="M0 -78 C-46 -80 -70 -40 -66 10 C-64 60 -80 110 -100 150"/>
      <path d="M0 -78 C46 -80 70 -40 66 10 C64 60 80 110 100 150"/>
      <path d="M0 -78 C-6 -60 -26 -40 -58 -30 M0 -78 C6 -60 26 -40 58 -30" stroke-width="1.6"/>
      <!-- 閉じた目・鼻・口元 -->
      <path d="M-36 14 q11 8 22 0 M14 14 q11 8 22 0"/>
      <path d="M-30 4 q11 -5 20 -2 M10 2 q11 -3 20 2" stroke-width="1.4" opacity=".7"/>
      <path d="M2 24 q-5 20 4 24"/>
      <path d="M-11 68 q11 7 22 0" stroke="${C.benikaba}"/>
      ${'' /* きらめきではなく、水分を表す小さな円 */}
      <circle cx="-86" cy="-30" r="4" fill="${C.benikaba}" stroke="none" opacity=".5"/>
      <circle cx="90" cy="-10" r="3" fill="${C.benikaba}" stroke="none" opacity=".4"/>
    </g>`)}
  ${rule(80, 990, 1120, 990)}
  ${folio(80, 1046, 'Point', 'start', C.benikaba)}
  ${t(200, 1048, 30, '乾燥が気になる目もと・口もとは、重ねづけを。', { font: MINCHO, w: 600 })}
  ${t(200, 1096, 22, '1本で約1〜2ヶ月分（朝晩1〜2滴ずつ使用した場合）', { fill: C.kurumi })}
  ${rule(80, 1136, 1120, 1136)}
  `, '朝と夜、三つのステップ 使い方');

export const productSpecs = () => {
  const rows = [
    ['商品名', 'モイストリペア セラム'],
    ['内容量', '30mL（約1〜2ヶ月分）'],
    ['区分', '化粧品（美容液）'],
    ['肌タイプ', 'すべての肌タイプ'],
    ['香り', '無香料'],
    ['使用期限', '開封後6ヶ月以内'],
    ['製造国', '日本'],
  ];
  return svg(1200, 1200, `
  <rect width="1200" height="1200" fill="${C.kinari}"/>
  ${folio(80, 98, 'Specification')}
  ${t(76, 172, 56, '商品仕様', { font: MINCHO, w: 600, ls: 6 })}
  ${arch(80, 250, 420, 700)}
  <rect x="80" y="880" width="420" height="70" fill="url(#table)"/>
  ${contactShadow(290, 880, 250, 0.4)}${serum(165, 335, 1.25)}
  <g stroke="${C.kogecha}" stroke-width="1.2">
    <line x1="460" x2="460" y1="338" y2="880"/><line x1="450" x2="470" y1="338" y2="338"/><line x1="450" x2="470" y1="880" y2="880"/>
    <line x1="198" x2="383" y1="914" y2="914"/><line x1="198" x2="198" y1="904" y2="924"/><line x1="383" x2="383" y1="904" y2="924"/>
  </g>
  <rect x="420" y="574" width="80" height="62" fill="${C.neri}"/>
  ${t(460, 600, 18, '高さ', { anchor: 'middle', w: 500 })}${t(460, 624, 18, '約105mm', { anchor: 'middle', w: 500 })}
  <rect x="236" y="900" width="110" height="28" fill="${C.kinari}"/>
  ${t(291, 921, 18, '幅 約38mm', { anchor: 'middle', w: 500 })}
  ${rule(560, 280, 1120, 280, C.kogecha, 1.2, 0.8)}
  ${rows
    .map(([k, v], i) => {
      const y = 280 + (i + 1) * 88;
      return `${t(580, y - 34, 21, k, { fill: C.kurumi, w: 500, ls: 2 })}${t(740, y - 33, 25, v, { w: 500 })}${rule(560, y, 1120, y, C.kurumi, 1, i === rows.length - 1 ? 0.8 : 0.4)}`;
    })
    .join('')}
  <rect x="560" y="1000" width="560" height="120" fill="${C.neri}"/>
  ${t(590, 1052, 22, '全成分・使用上の注意は、商品ページ下部の', { w: 500 })}
  ${t(590, 1088, 22, '「商品仕様」欄をご確認ください。', { w: 500 })}
  ${t(80, 1000, 16, '※サイズは目安です', { fill: C.kurumi })}
  `, '商品仕様（サイズ・内容量）');
};

/* 関連商品サムネイル（600×600） */
export const productLotion = () =>
  svg(600, 600, `
  ${studio(600, 600, 430, [330, 30, 0.9, 0.09])}
  ${leaf(140, 560, 0.5, -64, 'fill')}
  ${contactShadow(300, 520, 148, 0.4)}${lotion(226, 130, 0.82)}
  `, 'MIZUHA モイストローション 150mL');

export const productCream = () =>
  svg(600, 600, `
  ${studio(600, 600, 400, [330, 20, 0.9, 0.09])}
  ${creamSwatch(470, 552, 0.8)}
  ${contactShadow(300, 512, 325, 0.4)}${cream(137, 255, 1.25)}
  `, 'MIZUHA モイストクリーム 50g');

export const productSerumThumb = () =>
  svg(600, 600, `
  ${studio(600, 600, 430, [330, 30, 0.9, 0.09])}
  ${serumSwatch(450, 548, 0.8)}
  ${contactShadow(300, 520, 170, 0.4)}${serum(215, 149, 0.85)}
  `, 'MIZUHA モイストリペア セラム 30mL');

/* ------------------------------------------------------------------ */
/* 04 メールマガジン用ヒーロー（誌面の表紙のように）                   */
/* ------------------------------------------------------------------ */

export const emailHero = () =>
  svg(1200, 760, `
  <rect width="1200" height="760" fill="${C.kinari}"/>
  ${folio(70, 96, 'Members Only  —  Winter Issue Vol. 12')}
  ${rule(70, 118, 600, 118)}
  ${t(66, 232, 80, '冬の保湿フェア', { font: MINCHO, w: 600, ls: 2 })}
  ${t(70, 298, 34, '会員様へ、先行のお知らせ。', { font: MINCHO, w: 500, fill: C.benikaba, ls: 1 })}
  ${bigOff(66, 500, 200, C.benitobi, 'start')}
  <rect x="70" y="540" width="440" height="62" fill="${C.kogecha}"/>
  ${t(290, 580, 25, '12/4(金)20:00 スタート', { fill: C.kinari, w: 700, anchor: 'middle', ls: 1 })}
  ${t(70, 652, 24, '＋ ポイント10倍（要エントリー）・全品送料無料', { fill: C.benikaba, w: 500 })}
  ${arch(720, 70, 360, 690)}
  ${leafShadows(800, 150, 1, 0.08)}
  <rect x="720" y="650" width="360" height="110" fill="url(#table)"/>
  ${contactShadow(801, 650, 122)}${lotion(740, 326, 0.68)}
  ${contactShadow(914, 653, 148)}${serum(840, 330, 0.74)}
  ${contactShadow(1003, 690, 146, 0.3)}${cream(930, 576, 0.56)}
  ${seal(1112, 40, 44)}
  ${vtext(1134, 130, 22, VERT, { fill: C.kurumi })}
  ${t(1170, 744, 13, '※画像はイメージです', { fill: C.kurumi, anchor: 'end' })}
  `, '会員様限定 冬の保湿フェア 先行のお知らせ');

/* ブランドマーク（ファビコン兼用） */
export const iconMark = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">${seal(0, 0, 64)}</svg>
`;
