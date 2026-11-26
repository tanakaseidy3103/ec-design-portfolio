import { useEffect, useState } from 'react';

/**
 * 依存ライブラリを増やさないための最小限のルーター（静的ホスティングでもそのまま動作）
 *  - 通常：ハッシュ  #/banners
 *  - Figmaキャプチャ用：クエリ  ?page=banners&figma=1
 *    （キャプチャツールがURLのハッシュを書き換えても、表示するページが変わらないように）
 */
export type Route =
  | '/'
  | '/banners'
  | '/product-images'
  | '/product'
  | '/newsletter'
  | '/design-system'
  | '/artboards'
  | '/figma';

const ROUTES: Route[] = ['/', '/banners', '/product-images', '/product', '/newsletter', '/design-system', '/artboards', '/figma'];

/** ハッシュとクエリの両方のパラメータ（ハッシュ側が優先） */
export const params = () => {
  const p = new URLSearchParams(window.location.search);
  const hashQuery = window.location.hash.split('?')[1];
  if (hashQuery) new URLSearchParams(hashQuery).forEach((v, k) => p.set(k, v));
  return p;
};

const read = (): Route => {
  const hashPath = window.location.hash.replace(/^#/, '').split('?')[0];
  if (hashPath.startsWith('/') && (ROUTES as string[]).includes(hashPath)) return hashPath as Route;
  const page = new URLSearchParams(window.location.search).get('page');
  if (page !== null) {
    const path = `/${page.replace(/^\//, '')}`;
    if ((ROUTES as string[]).includes(path)) return path as Route;
  }
  return '/';
};

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(read);
  useEffect(() => {
    const onChange = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export const href = (route: Route) => `#${route}`;

/** public/ 配下のファイルへのパス（base: './' でも動くように） */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
