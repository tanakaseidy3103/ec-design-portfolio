import { useEffect, useRef, useState } from 'react';
import Points from '../components/Points';
import WorkPager from '../components/WorkPager';
import SiteFooter from '../components/SiteFooter';
import { product, yen, offRate } from '../data/product';
import { asset, href } from '../router';
import { BagIcon, HeartIcon } from '../components/Motifs';

/* ---------------- 小さな部品 ---------------- */

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  const pct = (value / 5) * 100;
  return (
    <span className="stars" style={{ fontSize: size }} aria-label={`5点中${value}点`}>
      <span className="stars__bg">★★★★★</span>
      <span className="stars__fg" style={{ width: `${pct}%` }}>★★★★★</span>
    </span>
  );
}

function useCountdown(endIso: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, new Date(endIso).getTime() - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { ended: diff === 0, d, hms: [h, m, s].map((n) => String(n).padStart(2, '0')).join(':') };
}

function Gallery() {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const total = product.images.length;
  const go = (i: number) => setIndex((i + total) % total);

  return (
    <div className="gallery">
      <div
        className="gallery__main"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        <img src={asset(product.images[index].src)} alt={product.images[index].alt} />
        <button type="button" className="gallery__nav gallery__nav--prev" onClick={() => go(index - 1)} aria-label="前の画像">
          ‹
        </button>
        <button type="button" className="gallery__nav gallery__nav--next" onClick={() => go(index + 1)} aria-label="次の画像">
          ›
        </button>
        <span className="gallery__count">
          {index + 1} / {total}
        </span>
      </div>
      <ul className="gallery__thumbs">
        {product.images.map((img, i) => (
          <li key={img.src}>
            <button type="button" aria-current={i === index} aria-label={`画像${i + 1}を表示`} onClick={() => setIndex(i)}>
              <img src={asset(img.src)} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- ページ本体 ---------------- */

const TABS = [
  ['desc', '商品説明'],
  ['howto', '使い方'],
  ['spec', '商品仕様'],
  ['review', 'レビュー'],
] as const;

export default function ProductPage() {
  const [variationId, setVariationId] = useState(product.variations[0].id);
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState(0);
  const [fav, setFav] = useState(false);
  const [toast, setToast] = useState(false);
  const countdown = useCountdown(product.saleEnd);

  const v = product.variations.find((x) => x.id === variationId)!;
  const off = offRate(v.price, v.regular);
  const points = Math.floor((v.price / 1.1) * 0.01) * product.pointRate;

  const addToCart = () => {
    setCart((c) => c + qty);
    setToast(true);
    window.setTimeout(() => setToast(false), 2400);
  };
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="store">
      {/* ポートフォリオ用の案内バー */}
      <div className="demo-bar">
        <a href={href('/')}>← ポートフォリオTOP</a>
        <p>
          <span>WORKS 03</span> 商品詳細ページ（デモ）
        </p>
        <a href={href('/newsletter')} className="demo-bar__next">
          次の作品 →
        </a>
      </div>

      {/* ショップヘッダー */}
      <div className="store-notice">
        <strong>【12/4 20:00〜】冬の保湿フェア</strong> 最大40%OFF＋ポイント10倍
        <span>エントリーはこちら ›</span>
      </div>
      <header className="store-header">
        <div className="store-wrap store-header__inner">
          <a className="store-logo" href={href('/product')}>
            <img src={asset('assets/icons/mizuha-mark.svg')} alt="" width={40} height={40} />
            <span>
              <span className="store-logo__en">MIZUHA</span>
              <span className="store-logo__jp">瑞葉 公式ショップ</span>
            </span>
          </a>
          <form className="store-search" role="search" onSubmit={(e) => e.preventDefault()}>
            <input type="search" placeholder="店内のキーワードで検索" aria-label="店内検索" />
            <button type="submit">検索</button>
          </form>
          <div className="store-icons">
            <button type="button" aria-label="お気に入り">
              <HeartIcon />
              <small>お気に入り</small>
            </button>
            <button type="button" aria-label={`買い物かご（${cart}点）`}>
              <BagIcon />
              <small>かご</small>
              {cart > 0 && <b className="store-icons__badge">{cart}</b>}
            </button>
          </div>
        </div>
        <nav className="store-nav" aria-label="ショップカテゴリ">
          <div className="store-wrap">
            {['冬の保湿フェア', 'ランキング', '化粧水', '美容液', 'クリーム', 'お得なセット', '定期便', 'ギフト'].map((c, i) => (
              <a key={c} href={href('/product')} className={i === 0 ? 'is-sale' : undefined}>
                {c}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="store-wrap">
        <ol className="breadcrumb">
          <li>MIZUHA公式ショップ</li>
          <li>スキンケア</li>
          <li>美容液</li>
          <li aria-current="page">モイストリペア セラム</li>
        </ol>

        {/* 商品メイン */}
        <section className="item">
          <Gallery />

          <div className="item-info">
            <ul className="badges">
              <li className="badge badge--red">{off}%OFF</li>
              <li className="badge badge--navy">送料無料</li>
              <li className="badge badge--yellow">ポイント{product.pointRate}倍</li>
              <li className="badge badge--outline">あす楽</li>
            </ul>
            <h1 className="item-info__name">{product.name}</h1>
            <p className="item-info__catch">{product.catchCopy}</p>
            <button type="button" className="item-info__rating" onClick={() => scrollTo('review')}>
              <Stars value={product.rating} />
              <b>{product.rating}</b>
              <span>（{yen(product.reviewCount)}件のレビュー）</span>
            </button>

            <div className="price-box">
              <div className="price-box__timer">
                {countdown.ended ? (
                  'このセールは終了しました'
                ) : (
                  <>
                    セール終了まで あと<b>{countdown.d}</b>日<b className="price-box__hms">{countdown.hms}</b>
                  </>
                )}
              </div>
              <p className="price-box__regular">
                当店通常価格 <s>{yen(v.regular)}円</s>（税込）
              </p>
              <p className="price-box__price">
                <span className="price-box__off">{off}%OFF</span>
                <strong>{yen(v.price)}</strong>
                <span className="price-box__yen">円</span>
                <span className="price-box__tax">税込 / 送料無料</span>
              </p>
              <p className="price-box__point">
                <span>{product.pointRate}倍</span>
                <b>{yen(points)}ポイント</b>獲得（要エントリー）
              </p>
            </div>

            <a className="coupon-strip" href={href('/product')} onClick={(e) => e.preventDefault()}>
              <img src={asset('assets/banners/coupon.svg')} alt="先着500名様 1,000円OFFクーポン 3,980円以上のご購入で利用可能" />
            </a>

            <fieldset className="variations">
              <legend>タイプを選択</legend>
              {product.variations.map((x) => (
                <label key={x.id} className={x.id === variationId ? 'is-checked' : undefined}>
                  <input type="radio" name="variation" value={x.id} checked={x.id === variationId} onChange={() => setVariationId(x.id)} />
                  <span className="variations__label">
                    {x.label}
                    <small>{x.note}</small>
                  </span>
                  <span className="variations__price">{yen(x.price)}円</span>
                </label>
              ))}
            </fieldset>

            <div className="qty">
              <span>数量</span>
              <div className="qty__stepper">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="数量を減らす">
                  −
                </button>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={qty}
                  aria-label="数量"
                  onChange={(e) => setQty(Math.min(10, Math.max(1, Number(e.target.value) || 1)))}
                />
                <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="数量を増やす">
                  ＋
                </button>
              </div>
              <small>在庫あり（お一人様10点まで）</small>
            </div>

            <div className="buy">
              <button type="button" className="buy__cart" onClick={addToCart}>
                買い物かごに入れる
              </button>
              <button type="button" className={`buy__fav${fav ? ' is-on' : ''}`} onClick={() => setFav((f) => !f)} aria-pressed={fav}>
                <HeartIcon />
                {fav ? 'お気に入り登録済み' : 'お気に入りに追加'}
              </button>
            </div>

            <ul className="ship">
              <li>
                <b>お届け</b>15時までのご注文で当日発送（土日祝除く）
              </li>
              <li>
                <b>送料</b>全国一律 送料無料
              </li>
              <li>
                <b>お支払い</b>クレジットカード / コンビニ決済 / 後払い
              </li>
            </ul>
          </div>
        </section>

        {/* タブ */}
        <nav className="item-tabs" aria-label="商品情報">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" onClick={() => scrollTo(id)}>
              {label}
            </button>
          ))}
        </nav>

        {/* 商品説明 */}
        <section id="desc" className="desc">
          <div className="desc-hero">
            <p className="desc-hero__vert" aria-hidden="true">季節を越えて、満ちる肌へ。</p>
            <p className="desc-hero__en">Moist Repair Serum</p>
            <h2>
              乾燥に負けない、
              <br />
              満ちるうるおい。
            </h2>
            <p>
              冷たい風や暖房で、肌が乾きやすい季節に。
              <br className="pc-only" />
              3種のヒアルロン酸<sup>※1</sup>とヒト型セラミド<sup>※2</sup>が、
              <br className="pc-only" />
              角層<sup>※3</sup>のすみずみまでうるおいを届けます。
            </p>
            <img src={asset('assets/products/serum-01-main.svg')} alt="" loading="lazy" />
          </div>

          <div className="worries">
            <h3>こんなお悩みはありませんか？</h3>
            <ul>
              <li>夕方になると肌がつっぱる</li>
              <li>化粧水だけでは物足りない</li>
              <li>季節の変わり目に肌がゆらぎやすい</li>
              <li>香りの強いスキンケアが苦手</li>
            </ul>
            <p className="worries__answer">
              そんなあなたに、<strong>MIZUHA モイストリペア セラム</strong>
            </p>
          </div>

          <img className="desc-img" src={asset('assets/products/serum-03-benefits.svg')} alt="3つのうるおいポイント：3種のヒアルロン酸配合、ヒト型セラミドでバリアケア、やさしい5つのフリー処方" loading="lazy" />
          <img className="desc-img" src={asset('assets/products/serum-04-ingredients.svg')} alt="こだわりの美容成分：ヒアルロン酸、セラミド、スクワラン、ツボクサエキス" loading="lazy" />
          <p className="desc-note">
            ※1 ヒアルロン酸Na、加水分解ヒアルロン酸、アセチルヒアルロン酸Na（保湿成分）　※2 セラミドNP、セラミドAP（保湿成分）　※3 角層まで
          </p>
        </section>

        <section id="howto" className="desc">
          <h2 className="store-h2">使い方</h2>
          <img className="desc-img" src={asset('assets/products/serum-05-howto.svg')} alt="使い方：1 化粧水でととのえる 2 1〜2滴を手のひらへ 3 顔全体になじませる" loading="lazy" />
        </section>

        {/* 仕様 */}
        <section id="spec" className="desc">
          <h2 className="store-h2">商品仕様</h2>
          <table className="spec-table">
            <tbody>
              {product.specs.map(([k, val]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* レビュー */}
        <section id="review" className="desc">
          <h2 className="store-h2">レビュー</h2>
          <div className="review-summary">
            <div className="review-summary__score">
              <b>{product.rating}</b>
              <Stars value={product.rating} size={22} />
              <span>{yen(product.reviewCount)}件</span>
            </div>
            <ul className="review-summary__bars">
              {product.ratingBreakdown.map((pct, i) => (
                <li key={i}>
                  <span>★{5 - i}</span>
                  <span className="bar">
                    <span style={{ width: `${pct}%` }} />
                  </span>
                  <span>{pct}%</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="reviews">
            {product.reviews.map((r) => (
              <li key={r.name}>
                <div className="reviews__head">
                  <Stars value={r.rating} />
                  <strong>{r.title}</strong>
                </div>
                <p>{r.body}</p>
                <small>
                  {r.name}（{r.age}・{r.skin}）　{r.date}
                </small>
              </li>
            ))}
          </ul>
          <p className="desc-note">※レビューは制作用の架空のものです。</p>
        </section>

        {/* 関連商品 */}
        <section className="desc">
          <h2 className="store-h2">あわせて買いたい</h2>
          <ul className="related">
            {product.related.map((r) => (
              <li key={r.name}>
                <img src={asset(r.src)} alt={r.name} loading="lazy" />
                <p>{r.name}</p>
                <p className="related__price">
                  <s>{yen(r.regular)}円</s>
                  <strong>{yen(r.price)}円</strong>
                  <span>{offRate(r.price, r.regular)}%OFF</span>
                </p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* 制作メモ（ポートフォリオ用） */}
      <section className="section section--tint store-notes">
        <div className="container two-col">
          <Points
            title="このページの制作ポイント"
            items={[
              { head: '購入判断に必要な情報をファーストビューに', body: '価格・割引率・送料・ポイント・残り時間・購入ボタンを、PCでは画面内、スマホでも固定バーで常に確認できるようにしました。' },
              { head: '二重価格表示のルールに配慮', body: '比較対照価格は「当店通常価格」と明記し、割引率は登録データから自動計算。手入力による表示ミスを防ぎます。' },
              { head: '更新しやすいデータ設計', body: '価格・セール期間・バリエーション・仕様はすべて1つのデータファイルに集約。セールの開始・終了時はデータ更新だけでページ全体に反映されます。' },
              { head: '画像とHTMLの使い分け', body: '世界観を伝える部分は画像、成分表や仕様など検索・読み上げが必要な情報はHTMLテキストで実装しました。' },
            ]}
          />
          <div className="checklist">
            <h3>公開前チェックリスト</h3>
            <ul>
              <li>販売価格・通常価格・割引率が画像とページで一致</li>
              <li>セール開始／終了日時の設定（タイマー含む）</li>
              <li>バリエーションごとの価格・在庫数</li>
              <li>全成分・広告文責・区分の記載</li>
              <li>PC・スマホ両方での表示とボタン動作</li>
              <li>画像のalt属性・リンク切れの確認</li>
            </ul>
          </div>
        </div>
        <WorkPager current="/product" />
      </section>
      <SiteFooter />

      {/* スマホ用 固定購入バー */}
      <div className="sticky-buy">
        <div>
          <span className="sticky-buy__off">{off}%OFF</span>
          <strong>{yen(v.price)}円</strong>
          <small>税込・送料無料</small>
        </div>
        <button type="button" onClick={addToCart}>
          かごに入れる
        </button>
      </div>

      <div className={`toast${toast ? ' is-show' : ''}`} role="status" aria-live="polite">
        ✓ 買い物かごに追加しました（{v.label} × {qty}）
      </div>
    </div>
  );
}
