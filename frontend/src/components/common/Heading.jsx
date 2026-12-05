/** En-tête de section : surtitre + titre + sous-titre optionnel. */
export default function Heading({ eyebrow, title, sub, centered = false, reveal = true }) {
  if (centered) {
    return (
      <div className="section-heading">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {sub && <p className="sub">{sub}</p>}
      </div>
    );
  }
  return (
    <div className={reveal ? 'rv' : undefined}>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}
