type Props = {
  no: string;
  titleEn: string;
  title: string;
  lead: string;
  meta: [string, string][];
};

/** 各作品ページ冒頭の「作品概要」 */
export default function WorkIntro({ no, titleEn, title, lead, meta }: Props) {
  return (
    <section className="work-intro">
      <div className="container work-intro__grid">
        <div>
          <p className="work-intro__no">
            <span>WORKS {no}</span> {titleEn}
          </p>
          <h1 className="work-intro__title">{title}</h1>
          <p className="work-intro__lead">{lead}</p>
        </div>
        <dl className="work-intro__meta">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
