type Props = { title?: string; items: { head: string; body: string }[] };

/** 「制作のポイント」リスト */
export default function Points({ title = '制作のポイント', items }: Props) {
  return (
    <div className="points">
      <h3 className="points__title">{title}</h3>
      <ol className="points__list">
        {items.map((it, i) => (
          <li key={it.head}>
            <span className="points__num">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <strong>{it.head}</strong>
              <p>{it.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
