import { profile } from '../data/profile';

export default function SiteFooter() {
  return (
    <footer className="pf-footer">
      <p className="pf-footer__note">
        ※本ポートフォリオに掲載しているブランド「MIZUHA」、商品、価格、キャンペーン、レビュー等はすべて制作用の架空のものです。
        <br />
        ※画像・イラストはすべてオリジナルで制作しています（実在の企業ロゴ・有料素材は使用していません）。
      </p>
      <p className="pf-footer__copy">© 2026 {profile.nameEn} — EC Design Portfolio</p>
    </footer>
  );
}
