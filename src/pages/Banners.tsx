import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import WorkIntro from '../components/WorkIntro';
import Points from '../components/Points';
import WorkPager from '../components/WorkPager';
import { asset } from '../router';

export default function Banners() {
  return (
    <>
      <SiteHeader />
      <main>
        <WorkIntro
          no="01"
          titleEn="PROMOTION BANNER"
          title="販促バナー"
          lead="冬の保湿フェアの告知用バナーです。店舗トップやセール会場に掲載することを想定し、「何が・いつまで・どれだけお得か」を一瞬で伝えることを目標に制作しました。"
          meta={[
            ['制作物', 'PCメインバナー / スマホ用バナー / クーポンバナー'],
            ['サイズ', '1200×480px / 750×1280px / 960×300px'],
            ['ツール', 'Illustrator（SVGで書き出し）'],
            ['制作時間', '約6時間（3点）'],
          ]}
        />

        <section className="section">
          <div className="container">
            <div className="showcase">
              <div className="showcase__head">
                <span className="showcase__label">A</span>
                <div>
                  <h2>PCメインバナー</h2>
                  <p>1200×480px／店舗トップ・セール特集ページのファーストビュー</p>
                </div>
              </div>
              <figure className="stage">
                <img
                  src={asset('assets/banners/campaign-pc.svg')}
                  alt="冬の保湿フェア 最大40%OFF 12/4(金)20:00〜12/11(金)1:59 ポイント10倍 全品送料無料"
                />
              </figure>
              <Points
                items={[
                  { head: '誌面の三つ折り構成', body: '左に明朝のフェア名と期間、中央にアーチの窓で商品、右に紅樺のパネルで割引率。雑誌の見開きのように役割を分け、どこを読めばよいか迷わない構成にしました。' },
                  { head: '「上品さ」と「お得さ」の両立', body: '数字は欧文セリフの大きな「40」で上品に、ただしパネルの面積とコントラストで最も強い要素に。原色や立体文字を使わずに売り場の訴求力を確保しています。' },
                  { head: '商品を「撮影したように」見せる', body: '台座やキラキラ素材の代わりに、接地影・ガラスの反射・成分ツボクサの葉の影で、スチール写真のような奥行きをつくりました。' },
                  { head: '注釈を必ず入れる', body: '割引率の根拠（当店通常価格比）やポイントのエントリー条件を明記し、誤認を招かない表示にしています。' },
                ]}
              />
            </div>

            <div className="showcase">
              <div className="showcase__head">
                <span className="showcase__label">B</span>
                <div>
                  <h2>スマートフォン用バナー</h2>
                  <p>750×1280px／スマホ版トップ・アプリ内の縦長枠</p>
                </div>
              </div>
              <div className="showcase__split">
                <div className="phone">
                  <div className="phone__screen">
                    <div className="phone__bar">MIZUHA 公式ショップ</div>
                    <img src={asset('assets/banners/campaign-sp.svg')} alt="冬の保湿フェア スマートフォン用バナー" />
                  </div>
                </div>
                <Points
                  items={[
                    { head: '縦長でも1スクロールで完結', body: 'スマホの画面幅でも読める文字サイズを確保し、上から「フェア名→割引率→商品→期間→ボタン」の順に視線が流れる構成にしました。' },
                    { head: '押せる場所をひとつに', body: '「セール会場はこちら」は焦茶の面＋細い矢印。ブランドのトーンを崩さずに、画面内で唯一の塗りのボタンとして目立たせています。' },
                    { head: 'PC版と同じパーツで再構成', body: '商品・アーチ・縦書きコピー・落款は共通パーツ。縦長でも同じ世界観で、制作と差し替えの手間も抑えられます。' },
                  ]}
                />
              </div>
            </div>

            <div className="showcase">
              <div className="showcase__head">
                <span className="showcase__label">C</span>
                <div>
                  <h2>クーポンバナー</h2>
                  <p>960×300px／商品ページ・カート前の誘導枠</p>
                </div>
              </div>
              <figure className="stage stage--light">
                <img
                  src={asset('assets/banners/coupon.svg')}
                  alt="先着500名様限定 1,000円OFFクーポン 3,980円以上のご購入で使える"
                />
              </figure>
              <Points
                items={[
                  { head: 'チケット型で「もらえる」を直感的に', body: '灰桜の券面と紅鳶の半券、点線の切り取り線でクーポン券の形に。右の半券だけを濃い色にして「獲得する」場所を明確にしています。' },
                  { head: '利用条件を明確に', body: '「先着500名様」「3,980円以上」「お一人様1回」など、問い合わせにつながりやすい条件を省略せずに記載しました。' },
                ]}
              />
            </div>
          </div>
        </section>
        <WorkPager current="/banners" />
      </main>
      <SiteFooter />
    </>
  );
}
