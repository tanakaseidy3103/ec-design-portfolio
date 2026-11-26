import { asset, href, useRoute, type Route } from '../router';

const NAV: { route: Route; label: string }[] = [
  { route: '/', label: 'TOP' },
  { route: '/banners', label: '販促バナー' },
  { route: '/product-images', label: '商品画像' },
  { route: '/product', label: '商品ページ' },
  { route: '/newsletter', label: 'メルマガ' },
];

export default function SiteHeader() {
  const route = useRoute();
  return (
    <header className="pf-header">
      <div className="pf-header__inner">
        <a className="pf-logo" href={href('/')}>
          <img src={asset('assets/icons/mizuha-mark.svg')} alt="" width={30} height={30} />
          <span>
            <i>EC Design Portfolio</i>
            <small>Vol. 01 — 2026 Winter</small>
          </span>
        </a>
        <nav className="pf-nav" aria-label="作品ナビゲーション">
          {NAV.map((n) => (
            <a key={n.route} href={href(n.route)} aria-current={route === n.route ? 'page' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
