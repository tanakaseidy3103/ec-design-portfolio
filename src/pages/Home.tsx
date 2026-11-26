import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { Leaf, ArchMark } from '../components/Motifs';
import { works } from '../data/works';
import { profile } from '../data/profile';
import { asset, href } from '../router';

const STRENGTHS = [
  {
    en: 'Accuracy',
    title: '正確さを最優先に',
    items: ['価格・税込表記・ポイント倍率は登録後に必ずダブルチェック', 'セール開始/終了の日時を一覧化し、切り替え漏れを防止', '画像とテキストの価格が一致しているかを最終確認'],
  },
  {
    en: 'Rules',
    title: '表示ルールを守る',
    items: ['二重価格は「当店通常価格」など根拠ある比較対照価格で表示', '化粧品の効能表現は薬機法の範囲内で、注釈（※）を明記', 'モールの商品画像ガイドライン（1枚目のテキスト量など）に配慮'],
  },
  {
    en: 'Speed',
    title: 'スピードと仕組み化',
    items: ['バナーや商品画像はパーツ化し、差し替えだけで量産', '可変データ（価格・期間）は1か所に集約して更新ミスを削減', 'CSV一括更新を想定した商品データの整理'],
  },
  {
    en: 'Analytics',
    title: '数字で振り返る',
    items: ['バナーのクリック率・商品ページの転換率を確認', 'A/Bパターンを用意し、訴求内容を比較検証', 'レビューや問い合わせから改善点を拾い上げる'],
  },
];

const FLOW = [
  ['依頼内容の確認', '期間・価格・対象商品を一覧で受領'],
  ['素材とデータの準備', '商品情報・注釈・素材を整理'],
  ['制作・ページ登録', 'パーツを組み合わせて効率よく制作'],
  ['ダブルチェック', 'チェックリストで価格と期間を照合'],
  ['公開・表示確認', 'PC/スマホの実機で表示確認'],
  ['効果測定・改善', '数値を見て次回施策に反映'],
];

const SKILLS = [
  { cat: 'デザイン', items: ['Photoshop', 'Illustrator', 'Figma', 'バナー・商品画像制作', '画像の書き出し・軽量化'] },
  { cat: 'コーディング', items: ['HTML / CSS', 'HTMLメール', 'レスポンシブ対応', 'React / TypeScript', 'SVG'] },
  { cat: 'EC運営', items: ['商品登録・情報更新', '商品CSV一括更新', 'セール・クーポン設定', '店舗ページ・特集ページ更新', 'レビュー・在庫の確認'] },
  { cat: 'その他', items: ['Excel / スプレッドシート', 'Googleアナリティクス', '薬機法・景品表示法の基礎知識'] },
];

/** 日本の伝統色をもとにしたパレット（値は近似色） */
const COLORS = [
  ['#FAF6EF', '生成り', 'kinari', '紙面のベース'],
  ['#F1E8DA', '練色', 'neri-iro', '面・アーチ'],
  ['#EBD3CA', '灰桜', 'haizakura', 'やわらかな面'],
  ['#B4675E', '紅樺', 'benikaba', 'ブランドの主役'],
  ['#9A4A41', '紅鳶', 'benitobi', '価格・セール'],
  ['#A07D68', '胡桃色', 'kurumi', '補助・線画'],
  ['#4A352C', '焦茶', 'kogecha', '見出し・本文'],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* カバー（美容誌の表紙をイメージ） */}
        <section className="cover">
          <div className="container cover__grid">
            <h1 className="cover__title">
              <span>「買いたい」を、</span>
              <span>正確に、美しく。</span>
            </h1>

            <figure className="cover__fig">
              <div className="cover__arch">
                <img src={asset('assets/products/serum-01-main.svg')} alt="MIZUHA モイストリペア セラムの商品画像" />
              </div>
              <figcaption>
                <i>fig. 01</i> MIZUHA Moist Repair Serum — 撮影スチール風の商品画像（SVG）
              </figcaption>
            </figure>

            <div className="cover__side">
              <p className="cover__issue">
                <i>EC Design Portfolio</i>
                <span>Vol. 01 — 2026 Winter</span>
              </p>
              <p className="cover__label">ECサイト運営・データ更新スタッフ 応募用ポートフォリオ</p>
              <p className="cover__lead">
                架空のスキンケアブランド「MIZUHA（瑞葉）」の冬キャンペーンを題材に、モール型ECで必要な
                販促バナー・商品画像・商品詳細ページ・メールマガジンを、ひとつのアートディレクションで制作しました。
              </p>
              <ol className="contents">
                {works.map((w) => (
                  <li key={w.no}>
                    <a href={href(w.route)}>
                      <span className="contents__no">{w.no}</span>
                      <span className="contents__title">{w.title}</span>
                      <span className="contents__en">{w.titleEn.toLowerCase()}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="cover__actions">
                <a className="btn btn--primary" href={href('/product')}>
                  商品ページを見る
                </a>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  作品一覧へ
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 作品一覧 */}
        <section className="section" id="works">
          <div className="container">
            <h2 className="sec-title">
              <span>Works</span>制作実績
            </h2>
            <div className="works">
              {works.map((w) => (
                <a key={w.no} className="work" href={href(w.route)}>
                  <figure className={`work__thumb${w.contain ? ' work__thumb--contain' : ''}`}>
                    <img src={asset(w.thumb)} alt={`${w.title}のサムネイル`} loading="lazy" />
                  </figure>
                  <div className="work__body">
                    <p className="work__no">
                      <span>{w.no}</span>
                      <i>{w.titleEn.toLowerCase()}</i>
                    </p>
                    <h3>{w.title}</h3>
                    <p className="work__lead">{w.lead}</p>
                    <p className="work__tags">{w.tags.join('　/　')}</p>
                    <span className="work__more">作品を見る</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* アートディレクション */}
        <section className="section section--tint">
          <div className="container">
            <h2 className="sec-title">
              <span>Art Direction</span>デザインガイド
            </h2>
            <div className="concept">
              <dl className="concept__table">
                <div><dt>ブランド</dt><dd>MIZUHA（瑞葉）— みずみずしい葉を名前に持つ、架空のスキンケアブランド</dd></div>
                <div><dt>キャンペーン</dt><dd>冬の保湿フェア（最大40%OFF・ポイント10倍・送料無料）</dd></div>
                <div><dt>ターゲット</dt><dd>30〜40代女性。冬の乾燥やゆらぎ肌に悩み、成分を比較して選ぶ方</dd></div>
                <div><dt>方向性</dt><dd><b>Japanese Beauty Editorial</b>。美容誌の誌面のような余白・明朝・縦書きで「上質さ」を、割引率と価格は大きな数字で「お得さ」を。雰囲気と売り場の分かりやすさを両立させます。</dd></div>
                <div><dt>しないこと</dt><dd>赤×黄の原色、グラデーションの立体文字、汎用の台座・キラキラ素材。商品と関係のない装飾は使いません。</dd></div>
              </dl>

              <div className="guide">
                <p className="guide__sub">伝統色のパレット</p>
                <ul className="swatches">
                  {COLORS.map(([hex, name, roma, use]) => (
                    <li key={hex}>
                      <span className="swatches__chip" style={{ background: hex }} />
                      <strong>{name}</strong>
                      <i>{roma}</i>
                      <small>{use}</small>
                    </li>
                  ))}
                </ul>

                <p className="guide__sub">タイポグラフィ</p>
                <div className="fonts">
                  <div>
                    <span className="fonts__sample fonts__sample--mincho">冬の保湿</span>
                    <p>Shippori Mincho<small>見出し・コピー（縦書きにも使用）</small></p>
                  </div>
                  <div>
                    <span className="fonts__sample fonts__sample--en">Vol. 12</span>
                    <p>Cormorant Garamond<small>英字・号数・大きな割引数字</small></p>
                  </div>
                  <div>
                    <span className="fonts__sample fonts__sample--sans">3,480円</span>
                    <p>Noto Sans JP<small>価格・本文・ボタン（可読性を優先）</small></p>
                  </div>
                </div>
              </div>
            </div>

            <p className="guide__sub guide__sub--center">オリジナルのグラフィック要素</p>
            <ul className="motifs">
              <li>
                <img src={asset('assets/icons/mizuha-mark.svg')} alt="" width={56} height={56} />
                <strong>瑞葉の落款</strong>
                <small>ブランド名の漢字を朱印風に。ラベル・バナー・ファビコンに共通で使用</small>
              </li>
              <li>
                <Leaf />
                <strong>ツボクサの葉</strong>
                <small>配合成分（ツボクサエキス）をそのままモチーフ化した線画</small>
              </li>
              <li>
                <ArchMark />
                <strong>アーチの窓</strong>
                <small>商品を「飾る」額縁。台座の代わりに奥行きをつくる</small>
              </li>
              <li>
                <span className="motifs__shadow" aria-hidden="true" />
                <strong>木漏れ日の影</strong>
                <small>葉の影を壁に落とし、撮影したスチールのような空気感に</small>
              </li>
              <li>
                <span className="motifs__folio" aria-hidden="true">
                  <i>Winter Issue — Vol. 12</i>
                </span>
                <strong>柱と細罫</strong>
                <small>雑誌の号数・ノンブルの書式で、全媒体の情報を整理</small>
              </li>
            </ul>
          </div>
        </section>

        {/* 強み */}
        <section className="section">
          <div className="container">
            <h2 className="sec-title">
              <span>Strength</span>データ更新業務で大切にしていること
            </h2>
            <div className="strengths">
              {STRENGTHS.map((s, i) => (
                <article key={s.en} className="strength">
                  <p className="strength__en">
                    <span>0{i + 1}</span>
                    <i>{s.en}</i>
                  </p>
                  <h3>{s.title}</h3>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <h3 className="flow-title">更新作業の進め方</h3>
            <ol className="flow">
              {FLOW.map(([t, d], i) => (
                <li key={t}>
                  <span className="flow__step">{String(i + 1).padStart(2, '0')}</span>
                  <strong>{t}</strong>
                  <small>{d}</small>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* スキル */}
        <section className="section section--tint">
          <div className="container">
            <h2 className="sec-title">
              <span>Skills</span>スキル・使用ツール
            </h2>
            <div className="skills">
              {SKILLS.map((s) => (
                <div key={s.cat} className="skills__group">
                  <h3>{s.cat}</h3>
                  <ul className="tags">
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* プロフィール */}
        <section className="section">
          <div className="container profile">
            <div className="profile__mark" aria-hidden="true">
              <img src={asset('assets/icons/mizuha-mark.svg')} alt="" />
            </div>
            <div>
              <h2 className="sec-title sec-title--left">
                <span>Profile</span>プロフィール
              </h2>
              <p className="profile__name">
                {profile.name}
                <small>{profile.role}</small>
              </p>
              <p className="profile__msg">{profile.message}</p>
              <p className="profile__contact">
                <i>Contact</i>
                <span>{profile.email}</span>
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
