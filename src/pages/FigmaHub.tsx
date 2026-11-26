import SiteHeader from '../components/SiteHeader';

/**
 * Figma キャプチャの一覧（どのURLを、どの画面幅で、Figmaのどのページへ）
 * docs/FIGMA.md と同じ内容をブラウザから開けるようにしたもの。
 */
type Target = { label: string; page: string; widths: string; how: string };

const FIGMA_PAGES: { name: string; targets: Target[] }[] = [
  {
    name: '01 — Home / Brand Identity',
    targets: [{ label: 'Home', page: '', widths: '1440 / 390', how: 'Entire screen' }],
  },
  {
    name: '02 — Promotional Banners',
    targets: [
      { label: '原寸アートボード（3点）', page: 'artboards&set=banners', widths: '1440', how: 'Select element（1枚ずつ）' },
      { label: '作品ページ', page: 'banners', widths: '1440 / 390', how: 'Entire screen' },
    ],
  },
  {
    name: '03 — Product Images',
    targets: [
      { label: '原寸アートボード（9点）', page: 'artboards&set=products', widths: '1440', how: 'Select element（1枚ずつ）' },
      { label: '作品ページ', page: 'product-images', widths: '1440 / 390', how: 'Entire screen' },
    ],
  },
  {
    name: '04 — Product Detail Page',
    targets: [{ label: '商品詳細ページ', page: 'product', widths: '1440 / 390', how: 'Entire screen' }],
  },
  {
    name: '05 — Email Newsletter',
    targets: [
      { label: 'メール本文（インライン表示）', page: 'newsletter', widths: '1440 / 390', how: 'Select element（.mail-inline）' },
      { label: 'ヒーロー原寸', page: 'artboards&set=email', widths: '1440', how: 'Select element' },
    ],
  },
  {
    name: '06 — Design System',
    targets: [
      { label: 'デザインシステム', page: 'design-system', widths: '1440', how: 'Entire screen / セクションごと' },
      { label: 'ブランドマーク', page: 'artboards&set=brand', widths: '1440', how: 'Select element' },
    ],
  },
];

export default function FigmaHub() {
  const base = `${window.location.origin}${window.location.pathname}`;
  return (
    <>
      <SiteHeader />
      <main className="section figma-hub">
        <div className="container">
          <h1 className="sec-title sec-title--left">
            <span>Figma Capture</span>Figma 取り込み用URL一覧
          </h1>
          <p className="work-intro__lead" style={{ marginBottom: 40 }}>
            すべて <code>figma=1</code>（キャプチャモード）付きのURLです。バナーや商品画像のSVGがインライン展開され、
            図形・線・テキストが個別のレイヤーとして取り込まれます。通常表示には影響しません。
          </p>
          <div className="figma-hub__wrap">
            <table>
              <thead>
                <tr>
                  <th>Figma のページ</th>
                  <th>対象</th>
                  <th>URL</th>
                  <th>画面幅</th>
                  <th>キャプチャ方法</th>
                </tr>
              </thead>
              <tbody>
                {FIGMA_PAGES.map((p) =>
                  p.targets.map((t, i) => {
                    const url = `${base}?page=${t.page}${t.page ? '&' : ''}figma=1`.replace('?page=&', '?');
                    return (
                      <tr key={p.name + t.label}>
                        {i === 0 && <th rowSpan={p.targets.length}>{p.name}</th>}
                        <td>{t.label}</td>
                        <td>
                          <a href={url}>
                            <code>{url}</code>
                          </a>
                        </td>
                        <td>{t.widths}</td>
                        <td>{t.how}</td>
                      </tr>
                    );
                  }),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}
