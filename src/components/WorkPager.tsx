import { works } from '../data/works';
import { href, type Route } from '../router';

/** 前後の作品へのナビゲーション */
export default function WorkPager({ current }: { current: Route }) {
  const i = works.findIndex((w) => w.route === current);
  const prev = works[i - 1];
  const next = works[i + 1];
  return (
    <nav className="pager container" aria-label="前後の作品">
      {prev ? (
        <a className="pager__link" href={href(prev.route)}>
          <small>← PREV　WORKS {prev.no}</small>
          {prev.title}
        </a>
      ) : (
        <a className="pager__link" href={href('/')}>
          <small>← BACK</small>TOPへ戻る
        </a>
      )}
      {next ? (
        <a className="pager__link pager__link--next" href={href(next.route)}>
          <small>NEXT　WORKS {next.no} →</small>
          {next.title}
        </a>
      ) : (
        <a className="pager__link pager__link--next" href={href('/')}>
          <small>BACK →</small>作品一覧へ
        </a>
      )}
    </nav>
  );
}
