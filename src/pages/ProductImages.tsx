import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import WorkIntro from '../components/WorkIntro';
import Points from '../components/Points';
import WorkPager from '../components/WorkPager';
import { asset } from '../router';

const IMAGES = [
  { src: 'assets/products/serum-01-main.svg', no: '01', title: 'メイン画像', body: '検索結果の一覧で表示される1枚目。文字を入れず、壁に落ちる葉の影・成分ツボクサの葉・美容液のテクスチャで、撮影スチールのように仕上げました。' },
  { src: 'assets/products/serum-02-sale.svg', no: '02', title: '販促画像', body: '左に商品写真、右に価格のコラムを置いた誌面レイアウト。期間限定価格・割引率・特典を集約し、セール終了後はこの1枚を差し替えるだけで済む設計です。' },
  { src: 'assets/products/serum-03-benefits.svg', no: '03', title: '特長インフォグラフィック', body: '大きな欧文の番号と明朝の見出しで、美容誌の特集ページのように構成。成分名には※で注釈を入れ、表現ルールに配慮しました。' },
  { src: 'assets/products/serum-04-ingredients.svg', no: '04', title: '成分紹介', body: 'アーチの中に商品を置き、成分を「標本」のように並べて役割を比較しやすく。フリー処方は細罫の表で静かに見せています。' },
  { src: 'assets/products/serum-05-howto.svg', no: '05', title: '使い方', body: '3ステップのイラストで使用順と量を説明。「何滴使うか」はお問い合わせが多い項目のため大きく表示しました。' },
  { src: 'assets/products/serum-06-specs.svg', no: '06', title: '商品仕様', body: 'サイズ感が分かる寸法線と仕様表。購入前の不安を減らし、返品・問い合わせの削減を狙いました。' },
];

export default function ProductImages() {
  return (
    <>
      <SiteHeader />
      <main>
        <WorkIntro
          no="02"
          titleEn="PRODUCT IMAGES"
          title="商品画像"
          lead="商品詳細ページのギャラリーに使う6枚の画像です。1枚目で興味を引き、2枚目でお得さ、3枚目以降で「なぜ良いのか」を順番に伝えるストーリーで構成しました。"
          meta={[
            ['制作物', '商品画像 6枚（ギャラリー用）'],
            ['サイズ', '1200×1200px（正方形で統一）'],
            ['ツール', 'Photoshop / Illustrator（SVG・PNG書き出し）'],
            ['制作時間', '約8時間（6点）'],
          ]}
        />
        <section className="section">
          <div className="container">
            <div className="gallery-grid">
              {IMAGES.map((img) => (
                <figure key={img.no} className="gallery-card">
                  <div className="gallery-card__img">
                    <img src={asset(img.src)} alt={img.title} loading="lazy" />
                  </div>
                  <figcaption>
                    <p className="gallery-card__no">IMAGE {img.no}</p>
                    <h3>{img.title}</h3>
                    <p>{img.body}</p>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="two-col">
              <Points
                items={[
                  { head: 'ギャラリー全体でトーンを統一', body: '生成りの紙面、明朝の見出し、紅樺の番号、アーチと葉の影を全画像で共通化。どの画像から見てもブランドの世界観が伝わります。' },
                  { head: 'スマホで読める文字サイズ', body: '商品ページはスマホでの閲覧が中心のため、画像が約375pxに縮小されても本文が読めるサイズ（1200px基準で25px以上）にしています。' },
                  { head: '可変情報は1枚に集約', body: '価格やセール期間など変わりやすい情報は02の販促画像だけに入れ、更新作業の手間とミスを最小限にしました。' },
                ]}
              />
              <div className="checklist">
                <h3>入稿前チェックリスト</h3>
                <ul>
                  <li>1枚目はテキスト・枠線を入れず、商品が主役になっているか</li>
                  <li>サイズ・解像度が規定どおりか（1200×1200px）</li>
                  <li>価格・割引率がページの登録価格と一致しているか</li>
                  <li>効能表現に注釈（※）と根拠が入っているか</li>
                  <li>ファイル名がルールどおりか（例：mz-serum-030_01.jpg）</li>
                  <li>スマホ表示で文字がつぶれていないか</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <WorkPager current="/product-images" />
      </main>
      <SiteFooter />
    </>
  );
}
