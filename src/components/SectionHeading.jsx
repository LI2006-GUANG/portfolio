import Reveal from './Reveal.jsx';

export default function SectionHeading({ index, eyebrow, title, desc, align = 'left', aside }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      <div className="section-heading__main">
        <p className="section-heading__eyebrow">
          <span className="section-heading__index">{index}</span>
          <span>{eyebrow}</span>
        </p>
        <h2 className="section-heading__title">{title}</h2>
        {desc ? <p className="section-heading__desc">{desc}</p> : null}
      </div>
      {aside ? <div className="section-heading__aside">{aside}</div> : null}
    </Reveal>
  );
}
