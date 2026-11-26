import { useEffect, useState } from 'react';
import { asset } from '../router';

/**
 * キャプチャモード専用：メールHTMLを iframe ではなくページ内に直接描画する。
 * （iframe の中身は Figma のキャプチャでレイヤー化されないため）
 *
 *  - 配信用の newsletter.html 自体は変更しない（実際のメールはPNGのまま）
 *  - メール用PNGを、同じ絵柄の原本SVGに差し替え → capture.ts がインライン展開して編集可能に
 *  - メールの <style> は .mail-inline の中だけに効くよう CSS ネストで閉じ込める
 */
const PNG_TO_SVG: Record<string, string> = {
  'images/hero.png': 'assets/email/hero.svg',
  'images/coupon.png': 'assets/banners/coupon.svg',
  'images/benefits.png': 'assets/products/serum-03-benefits.svg',
  'images/serum.png': 'assets/products/serum-thumb.svg',
  'images/lotion.png': 'assets/products/lotion-thumb.svg',
  'images/cream.png': 'assets/products/cream-thumb.svg',
};

export default function EmailInline({ width }: { width: number }) {
  const [html, setHtml] = useState('');
  const [css, setCss] = useState('');

  useEffect(() => {
    fetch(asset('email/newsletter.html'))
      .then((r) => r.text())
      .then((text) => {
        const doc = new DOMParser().parseFromString(text, 'text/html');
        doc.querySelectorAll('img').forEach((img) => {
          const src = img.getAttribute('src') ?? '';
          img.setAttribute('src', asset(PNG_TO_SVG[src] ?? `email/${src}`));
        });
        // サイト側の .btn と衝突しないよう、メール内のクラス名だけ付け替える
        doc.querySelectorAll('.btn').forEach((el) => el.classList.replace('btn', 'mail-btn'));
        const styles = Array.from(doc.querySelectorAll('style')).map((s) => s.textContent ?? '').join('\n');
        setCss(styles.replace(/\.btn\b/g, '.mail-btn'));
        setHtml(doc.body.innerHTML);
      });
  }, []);

  return (
    <div className="mail-inline" data-figma-frame="Email Newsletter" style={{ width, maxWidth: '100%', margin: '0 auto', background: '#F1E8DA' }}>
      {/* サイト本文の字間・行間・約物詰めを引き継がず、単体のメールと同じ組版に戻す */}
      <style>{`.mail-inline { letter-spacing: normal; line-height: normal; font-feature-settings: normal; font-size: 16px; ${css} }`}</style>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
