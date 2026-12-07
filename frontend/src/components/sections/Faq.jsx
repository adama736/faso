import { useState } from 'react';
import { useContent } from '../../hooks/useContent';
import '../../styles/faq.css';

function FaqItem({ item, open, onToggle }) {
  const id = `faq-${item.id}`;
  return (
    <li className={'fq-item' + (open ? ' open' : '')}>
      <h3 className="fq-q">
        <button type="button" id={`${id}-b`} aria-expanded={open} aria-controls={`${id}-a`} onClick={onToggle}>
          <span>{item.question}</span>
          <svg className="fq-ico" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3.5 6l4.5 4.5L12.5 6" />
          </svg>
        </button>
      </h3>
      {/* réponse toujours présente dans la page : ouverture fluide par la hauteur de la grille */}
      <div className="fq-a" id={`${id}-a`} role="region" aria-labelledby={`${id}-b`}
        inert={open ? undefined : ''}>
        <div><p>{item.answer}</p></div>
      </div>
    </li>
  );
}

export default function Faq() {
  const faq = useContent('faq');
  const [open, setOpen] = useState(() => new Set());

  const toggle = (id) => setOpen((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <section id="faq" className="fq" aria-labelledby="fq-title">
      <div className="wrap fq-in">
        <header className="fq-head rv">
          <div className="eyebrow">Questions fréquentes</div>
          <h2 id="fq-title">L’essentiel pour travailler avec SDS</h2>
          <p>
            Administrations, institutions financières, entreprises et partenaires : nos domaines d’intervention,
            notre méthode et la manière d’engager un projet avec nos équipes.
          </p>
          <a className="fq-more" href="#contact">Une autre question ? Contactez-nous <span aria-hidden="true">→</span></a>
        </header>
        <ul className="fq-list">
          {faq.map((f) => (
            <FaqItem key={f.id} item={f} open={open.has(f.id)} onToggle={() => toggle(f.id)} />
          ))}
        </ul>
      </div>
    </section>
  );
}
