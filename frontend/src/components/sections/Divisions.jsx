import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';
import '../../styles/divisions.css';

// Présentation éditoriale de chaque division (les domaines viennent de l'API / de la base)
const META = {
  technologies: {
    icon: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /><path d="M9.5 8.5 7.5 10l2 1.5M14.5 8.5l2 1.5-2 1.5" /></>,
    text: 'Ingénierie informatique, développement logiciel, cloud, infrastructures, cybersécurité et data.',
  },
  fintech: {
    icon: <><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M3 10h18" /><path d="M7 14.5h4" /><circle cx="16.5" cy="14.5" r="1.5" /></>,
    text: 'Technologies financières, paiements numériques, intégrations financières et solutions digitales.',
  },
};

export default function Divisions() {
  const divisions = useContent('divisions');

  return (
    <section id="divisions" className="dv">
      <div className="wrap">
        <Heading eyebrow="Domaines d’expertise" title="Deux divisions complémentaires"
          sub="Pour couvrir l’ingénierie informatique et les technologies financières." />
        <div className="dv-grid">
          {divisions.map((d, i) => {
            const meta = META[d.slug] || {};
            return (
              <article className={'dv-block rv ' + (d.slug || '')} key={d.id} aria-labelledby={`dv-${d.id}`}
                style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="dv-top">
                  <span className="dv-ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{meta.icon}</svg>
                  </span>
                  <span className="dv-n">Division {String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 id={`dv-${d.id}`}>{d.name}</h3>
                {meta.text && <p className="dv-text">{meta.text}</p>}
                <h4 className="dv-sub">Principaux domaines d’intervention</h4>
                <ul className="dv-list">{d.services.map((s) => <li key={s}>{s}</li>)}</ul>
                {d.regulatory_note && <p className="dv-note">{d.regulatory_note}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
