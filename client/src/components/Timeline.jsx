import Reveal from './Reveal';

export default function Timeline({ items, compact = false }) {
  return (
    <ol className="timeline">
      {items.map((it) => (
        <Reveal as="li" key={it._id}>
          <div className="timeline-head">
            <h3>{it.title}</h3>
            <span className="when">{it.period}</span>
          </div>
          {it.organization && <p className="org">{it.organization}</p>}
          {it.description && <p>{it.description}</p>}
          {!compact && it.bullets?.length > 0 && (
            <ul className="bullets">{it.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          )}
        </Reveal>
      ))}
    </ol>
  );
}
