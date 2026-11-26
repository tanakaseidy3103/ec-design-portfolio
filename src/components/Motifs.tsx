/**
 * ブランドの小さなグラフィック要素（サイト用のインラインSVG）
 * scripts/lib/parts.mjs の描画と同じ形を使い、画像とWebでモチーフを統一しています。
 */

/** ツボクサの葉（線画） */
export function Leaf({ size = 56 }: { size?: number }) {
  return (
    <svg className="motif-leaf" width={size} height={size} viewBox="-60 -100 120 130" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M0 -6 C2 10 6 20 12 30" />
        <path d="M0 -6 C-8 2 -40 -4 -46 -38 C-52 -74 -22 -94 0 -90 C22 -94 52 -74 46 -38 C40 -4 8 2 0 -6 Z" />
        <path d="M0 -6 L-35 -26 M0 -6 L-20 -42 M0 -6 L0 -48 M0 -6 L20 -42 M0 -6 L35 -26" opacity=".7" />
      </g>
    </svg>
  );
}

/** アーチの窓 */
export function ArchMark({ size = 56 }: { size?: number }) {
  return (
    <svg className="motif-arch" width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
      <path d="M12 54 V26 A16 16 0 0 1 44 26 V54 Z" fill="var(--neri)" stroke="currentColor" strokeWidth="1.2" />
      <rect x="23" y="30" width="10" height="22" rx="3" fill="var(--haizakura)" />
      <rect x="25" y="24" width="6" height="7" rx="1" fill="var(--kogecha)" />
    </svg>
  );
}

/** カートとお気に入り（ショップヘッダー用・絵文字の代わり） */
export function BagIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function HeartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
    </svg>
  );
}
