import { useRef, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import WorkIntro from '../components/WorkIntro';
import Points from '../components/Points';
import WorkPager from '../components/WorkPager';
import { asset } from '../router';
import { isFigmaMode } from '../figma/capture';
import EmailInline from '../figma/EmailInline';

const DEVICES = [
  { id: 'pc', label: 'PC表示（600px）', width: 680 },
  { id: 'sp', label: 'スマホ表示（375px）', width: 375 },
] as const;

export default function Newsletter() {
  const [device, setDevice] = useState<(typeof DEVICES)[number]['id']>('pc');
  const [height, setHeight] = useState(2400);
  const frame = useRef<HTMLIFrameElement>(null);
  const width = DEVICES.find((d) => d.id === device)!.width;

  // iframe の高さをメール本文に合わせる（同一オリジンなので取得可能）。表示幅の切り替えにも追従する
  const fit = () => {
    const body = frame.current?.contentDocument?.body;
    if (!body) return;
    const update = () => setHeight(body.offsetHeight);
    update();
    new ResizeObserver(update).observe(body);
  };

  return (
    <>
      <SiteHeader />
      <main>
        <WorkIntro
          no="04"
          titleEn="E-MAIL NEWSLETTER"
          title="メールマガジン"
          lead="会員様向けに、冬の保湿フェアを先行告知するHTMLメールです。開封直後に「特別感」と「お得さ」が伝わり、エントリー・購入へ迷わず進める構成にしました。"
          meta={[
            ['件名', '【会員様限定】最大40%OFF！冬の保湿フェア先行のお知らせ'],
            ['プリヘッダー', '12/4(金)20時スタート。ポイント10倍エントリー受付中'],
            ['仕様', '幅600px / テーブルレイアウト / インラインCSS'],
            ['ツール', 'HTML / CSS / Photoshop（PNG書き出し）'],
          ]}
        />
        <section className="section">
          <div className="container mail-layout">
            <div className="mail-preview">
              <div className="device-toggle" role="tablist" aria-label="表示サイズ">
                {DEVICES.map((d) => (
                  <button key={d.id} type="button" role="tab" aria-selected={device === d.id} onClick={() => setDevice(d.id)}>
                    {d.label}
                  </button>
                ))}
              </div>
              <div className="mail-client">
                <div className="mail-client__head">
                  <p>
                    <b>差出人</b>MIZUHA 公式ショップ &lt;news@mizuha.example&gt;
                  </p>
                  <p>
                    <b>件名</b>【会員様限定】最大40%OFF！冬の保湿フェア先行のお知らせ
                  </p>
                </div>
                <div className="mail-client__body">
                  {isFigmaMode() ? (
                    <EmailInline width={width} />
                  ) : (
                  <iframe
                    ref={frame}
                    title="HTMLメールマガジンのプレビュー"
                    src={asset('email/newsletter.html')}
                    style={{ width, height }}
                    onLoad={fit}
                  />
                  )}
                </div>
              </div>
              <a className="btn btn--ghost mail-open" href={asset('email/newsletter.html')} target="_blank" rel="noreferrer">
                メールHTMLを単体で開く ↗
              </a>
            </div>
            <aside className="mail-notes">
              <Points
                items={[
                  { head: '最初の1画面で要点を伝える', body: 'ヒーロー画像に「会員様限定・最大40%OFF・開始日時」をまとめ、画像がブロックされても伝わるようにalt属性にも同じ内容を記載しました。' },
                  { head: '行動を1つに絞る', body: 'メインの行動は「エントリーする」に統一。ボタンは画像ではなくHTMLで作り、画像非表示の環境でもクリックできます。' },
                  { head: 'メールソフトの互換性', body: 'レイアウトはtable、スタイルはインラインで指定。Outlook向けの条件付きコメントや、スマホでの1カラム表示用メディアクエリも入れています。' },
                  { head: '法令表記', body: '送信者名・所在地・問い合わせ先・配信停止リンクをフッターに明記しています（特定電子メール法を想定）。' },
                ]}
              />
            </aside>
          </div>
        </section>
        <WorkPager current="/newsletter" />
      </main>
      <SiteFooter />
    </>
  );
}
