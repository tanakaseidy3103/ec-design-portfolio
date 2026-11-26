import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import Points from '../components/Points';
import { Leaf, ArchMark, BagIcon, HeartIcon } from '../components/Motifs';
import { asset } from '../router';

/**
 * 06 — Design System
 * サイトで実際に使っているトークン・クラス・コンポーネントをそのまま並べたページ。
 * （見本用に作り直したものではなく、global.css / portfolio.css / store.css の実物）
 * CSS変数名を併記しているので、Figma 側で同名の Variables を用意すると色が自動で紐づきます。
 */
const COLORS = [
  ['--kinari', '#FAF6EF', '生成り', '紙面のベース'],
  ['--neri', '#F1E8DA', '練色', '面・アーチ'],
  ['--sand', '#E4D5C1', '砂色', '床面'],
  ['--haizakura', '#EBD3CA', '灰桜', 'やわらかな面'],
  ['--benikaba', '#B4675E', '紅樺', 'ブランドの主役'],
  ['--benitobi', '#9A4A41', '紅鳶', '価格・セール・購入ボタン'],
  ['--kurumi', '#A07D68', '胡桃色', '補助テキスト・線画'],
  ['--kogecha', '#4A352C', '焦茶', '見出し・本文・主ボタン'],
];

const SPACING = [
  ['--section (PC)', 120],
  ['--section (SP)', 80],
  ['heading → content', 64],
  ['column gap', 56],
  ['container padding (PC)', 32],
  ['container padding (SP)', 20],
];

export default function DesignSystem() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="work-intro">
          <div className="container work-intro__grid">
            <div>
              <p className="work-intro__no">
                <span>06</span> Design System
              </p>
              <h1 className="work-intro__title">デザインシステム</h1>
              <p className="work-intro__lead">
                Japanese Beauty Editorial — 全制作物で共通のカラー・タイポグラフィ・コンポーネント・グラフィック要素。サイトで実際に使用しているスタイルをそのまま掲載しています。
              </p>
            </div>
            <dl className="work-intro__meta">
              <div><dt>カラー</dt><dd>日本の伝統色 8色（CSS変数）</dd></div>
              <div><dt>書体</dt><dd>Shippori Mincho / Cormorant Garamond / Noto Sans JP</dd></div>
              <div><dt>原則</dt><dd>価格は必ず紅鳶のゴシック太字。装飾は商品と関係のあるものだけ</dd></div>
            </dl>
          </div>
        </section>

        <div className="section">
          <div className="container">
            {/* Color */}
            <section className="ds-block" data-figma-frame="Color">
              <h2><i>Color</i>カラー</h2>
              <ul className="ds-colors">
                {COLORS.map(([v, hex, jp, use]) => (
                  <li key={v}>
                    <span style={{ background: `var(${v})` }} />
                    <strong>{jp}</strong>
                    <code>{v}</code>　<code>{hex}</code>
                    <br />
                    {use}
                  </li>
                ))}
              </ul>
            </section>

            {/* Typography */}
            <section className="ds-block" data-figma-frame="Typography">
              <h2><i>Typography</i>タイポグラフィ</h2>
              <div className="ds-type">
                <div>
                  <small><b>Display</b><br />Shippori Mincho 600 / 48px / ls .1em</small>
                  <p className="work-intro__title" style={{ margin: 0 }}>冬の保湿フェア</p>
                </div>
                <div>
                  <small><b>Section title</b><br />Cormorant Italic 16px + Shippori Mincho 600 / 32px</small>
                  <h3 className="sec-title sec-title--left" style={{ margin: 0 }}>
                    <span>Works</span>制作実績
                  </h3>
                </div>
                <div>
                  <small><b>Heading</b><br />Shippori Mincho 600 / 23px</small>
                  <div className="showcase__head" style={{ margin: 0, border: 0, padding: 0 }}>
                    <span className="showcase__label">A</span>
                    <h3 style={{ fontFamily: 'var(--font-mincho)', fontWeight: 600, fontSize: 23, letterSpacing: '.08em' }}>PCメインバナー</h3>
                  </div>
                </div>
                <div>
                  <small><b>Folio</b><br />Cormorant Garamond Italic / 26px</small>
                  <p className="cover__issue" style={{ margin: 0, border: 0, padding: 0 }}>
                    <i>EC Design Portfolio</i>
                    <span>Vol. 01 — 2026 Winter</span>
                  </p>
                </div>
                <div>
                  <small><b>Body</b><br />Noto Sans JP 400 / 15px / lh 1.9</small>
                  <p className="work-intro__lead">
                    分子サイズの異なる3種のヒアルロン酸が、角層のすみずみまでうるおいを届けます。
                  </p>
                </div>
                <div>
                  <small><b>Price</b><br />Noto Sans JP 700 / 44px / 紅鳶</small>
                  <div className="store">
                    <p className="price-box__price">
                      <span className="price-box__off">30%OFF</span>
                      <strong>3,480</strong>
                      <span className="price-box__yen">円</span>
                      <span className="price-box__tax">税込 / 送料無料</span>
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Components */}
            <section className="ds-block" data-figma-frame="Components">
              <h2><i>Components</i>コンポーネント</h2>
              <div className="ds-grid-2">
                <div className="ds-row">
                  <div className="ds-item">
                    <small>Button / Primary</small>
                    <a className="btn btn--primary" href="#/design-system">商品ページを見る</a>
                  </div>
                  <div className="ds-item">
                    <small>Button / Ghost</small>
                    <a className="btn btn--ghost" href="#/design-system">作品一覧へ</a>
                  </div>
                  <div className="ds-item">
                    <small>Tags</small>
                    <ul className="tags">
                      <li>Photoshop</li>
                      <li>HTMLメール</li>
                      <li>商品CSV一括更新</li>
                    </ul>
                  </div>
                </div>

                <div className="store">
                  <div className="ds-row">
                    <div className="ds-item" style={{ width: '100%' }}>
                      <small>Store / Add to cart</small>
                      <div className="buy" style={{ margin: 0 }}>
                        <button type="button" className="buy__cart">買い物かごに入れる</button>
                        <button type="button" className="buy__fav">
                          <HeartIcon />
                          お気に入りに追加
                        </button>
                      </div>
                    </div>
                    <div className="ds-item">
                      <small>Store / Badges</small>
                      <ul className="badges" style={{ margin: 0 }}>
                        <li className="badge badge--red">30%OFF</li>
                        <li className="badge badge--navy">送料無料</li>
                        <li className="badge badge--yellow">ポイント10倍</li>
                        <li className="badge badge--outline">あす楽</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="store">
                  <div className="ds-item">
                    <small>Store / Variation</small>
                    <fieldset className="variations" style={{ margin: 0 }}>
                      <label className="is-checked">
                        <input type="radio" name="ds-v" defaultChecked />
                        <span className="variations__label">単品 30mL<small>送料無料</small></span>
                        <span className="variations__price">3,480円</span>
                      </label>
                      <label>
                        <input type="radio" name="ds-v" />
                        <span className="variations__label">2本セット<small>1本あたり3,290円</small></span>
                        <span className="variations__price">6,580円</span>
                      </label>
                    </fieldset>
                  </div>
                </div>

                <div className="store">
                  <div className="ds-item">
                    <small>Store / Price box</small>
                    <div className="price-box" style={{ margin: 0 }}>
                      <div className="price-box__timer">セール終了まで あと<b>14</b>日<b className="price-box__hms">05:37:18</b></div>
                      <p className="price-box__regular">当店通常価格 <s>4,980円</s>（税込）</p>
                      <p className="price-box__price">
                        <span className="price-box__off">30%OFF</span>
                        <strong>3,480</strong>
                        <span className="price-box__yen">円</span>
                        <span className="price-box__tax">税込 / 送料無料</span>
                      </p>
                      <p className="price-box__point"><span>10倍</span><b>310ポイント</b>獲得（要エントリー）</p>
                    </div>
                  </div>
                </div>

                <Points
                  title="Points / 制作のポイント"
                  items={[
                    { head: '誌面の三つ折り構成', body: '左にコピー、中央に商品、右に割引率のパネル。' },
                    { head: '価格は紅鳶のゴシック', body: '雰囲気は誌面、価格は売り場の読みやすさで。' },
                  ]}
                />

                <div className="checklist">
                  <h3>Checklist / 公開前チェック</h3>
                  <ul>
                    <li>販売価格・通常価格・割引率が一致</li>
                    <li>セール開始／終了日時の設定</li>
                    <li>PC・スマホでの表示確認</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Graphic elements */}
            <section className="ds-block" data-figma-frame="Graphic elements">
              <h2><i>Graphic elements</i>グラフィック要素</h2>
              <ul className="motifs">
                <li>
                  <img src={asset('assets/icons/mizuha-mark.svg')} alt="瑞葉の落款" width={56} height={56} />
                  <strong>瑞葉の落款</strong>
                  <small>ブランドマーク</small>
                </li>
                <li>
                  <Leaf />
                  <strong>ツボクサの葉</strong>
                  <small>配合成分のモチーフ</small>
                </li>
                <li>
                  <ArchMark />
                  <strong>アーチの窓</strong>
                  <small>商品の額縁</small>
                </li>
                <li>
                  <span className="motifs__folio" aria-hidden="true">
                    <i>Winter Issue — Vol. 12</i>
                  </span>
                  <strong>柱と細罫</strong>
                  <small>号数・ノンブル</small>
                </li>
                <li>
                  <span style={{ display: 'flex', gap: 16, color: 'var(--kogecha)' }}>
                    <HeartIcon />
                    <BagIcon />
                  </span>
                  <strong>アイコン</strong>
                  <small>1.5px の細い線</small>
                </li>
              </ul>
            </section>

            {/* Spacing */}
            <section className="ds-block" data-figma-frame="Spacing">
              <h2><i>Spacing</i>余白</h2>
              <ul className="ds-spacing">
                {SPACING.map(([k, v]) => (
                  <li key={k}>
                    <span style={{ background: 'none', height: 'auto' }}>
                      {k}　<b>{v}px</b>
                    </span>
                    <span style={{ width: Number(v) * 3 }} />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
