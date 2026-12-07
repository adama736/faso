import { useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO_MSG, waLink } from '../../config/site';
import { EUROPE_OFFERS } from '../../content/static';
import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';
import '../../styles/projects.css';

const ALL = 'Tous';

// Pictogrammes fins (24 × 24, trait) : par domaine de projet, puis par offre
const ICONS = {
  Paiements: 'M3 6.5h18v11H3z M3 10h18 M6.5 14.5h4',
  Administration: 'M3 20h18 M4.5 9.5 12 4l7.5 5.5 M6 10v7.5 M10 10v7.5 M14 10v7.5 M18 10v7.5',
  Identité: 'M4 5.5h16v13H4z M8.5 10.3a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0 M7 15.5c.6-1.6 1.9-2.4 3.3-2.4s2.7.8 3.3 2.4 M15 9.5h2.5 M15 12.5h2.5',
  Mobilité: 'M5 17.5a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0 M15.4 17.5a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 1 0-3.6 0 M3.5 17.5V8h11v9.5 M14.5 11h3.5l2.5 3v3.5 M8.6 17.5h6.8',
  Technologies: 'M7 7h10v10H7z M10 10h4v4h-4z M10 3.5V7 M14 3.5V7 M10 17v3.5 M14 17v3.5 M3.5 10H7 M3.5 14H7 M17 10h3.5 M17 14h3.5',
  portail: 'M3.5 5h17v14h-17z M3.5 9h17 M6.5 7h.01 M9 7h.01 M7 12.5h6 M7 15.5h10',
  paiement: 'M4 9h14l-3.5-3.5 M20 15H6l3.5 3.5',
  acces: 'M12 3.5 19 6v5.5c0 4.3-3 7.5-7 9-4-1.5-7-4.7-7-9V6z M9.2 12l2 2 3.6-4',
  default: 'M4 4h16v16H4z M4 9h16',
};
const OFFER_ICONS = ['portail', 'paiement', 'acces'];

const Icon = ({ name, size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={ICONS[name] || ICONS.default} />
  </svg>
);

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (project && !ref.current.open) ref.current.showModal();
  }, [project]);

  return (
    <dialog id="dlg" ref={ref} aria-labelledby="dt" onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
      {project && (
        <div className="dlg">
          <div className="tag">{project.domain}</div>
          <h3 id="dt">{project.name}</h3>
          <p style={{ margin: 0 }}>{project.summary} Visuel d’illustration. Client et pays non communiqués (confidentialité) ; état d’avancement et références sur demande.</p>
          <ul>{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          <div className="row">
            <a className="btn small" href={waLink(`Bonjour SDS, je souhaite la fiche du projet ${project.name}.`)}>Demander la fiche</a>
            <button className="btn small ghost" style={{ color: 'var(--ink)' }} onClick={() => ref.current.close()}>Fermer</button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Projects() {
  const projects = useContent('projects');
  const [domain, setDomain] = useState(ALL);
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState(false); // sur mobile : 4 projets, puis « Voir les projets »

  const domains = useMemo(() => [ALL, ...new Set(projects.map((p) => p.domain))], [projects]);
  const visible = projects.filter((p) => domain === ALL || p.domain === domain);

  return (
    <>
      <section id="vitrine" className="pj">
        <div className="wrap">
          <Heading eyebrow="Portefeuille" title="Projets stratégiques de digitalisation"
            sub="Identité, paiements, administration, mobilité : filtrez par domaine et ouvrez chaque fiche pour le détail." />

          <div className="pj-filters" role="group" aria-label="Filtrer les projets">
            {domains.map((d) => (
              <button key={d} type="button" className="pj-filter" aria-pressed={d === domain} onClick={() => setDomain(d)}>{d}</button>
            ))}
          </div>

          <ul className={'pj-grid' + (expanded ? '' : ' collapsed')}>
            {visible.map((p) => (
              <li key={p.id}>
                <button type="button" className="pj-card" onClick={() => setSelected(p)} aria-haspopup="dialog">
                  <span className="pj-thumb">
                    {p.image_url
                      ? <img src={p.image_url} alt="" width="44" height="44" loading="lazy" decoding="async" />
                      : <Icon name={p.domain} />}
                  </span>
                  <span className="pj-body">
                    <span className="pj-domain">{p.domain}</span>
                    <span className="pj-name">{p.name}</span>
                    <span className="pj-text">{p.summary}</span>
                    <span className="pj-more">Découvrir le projet <span aria-hidden="true">→</span></span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {!expanded && visible.length > 4 && (
            <button type="button" className="pj-showall" onClick={() => setExpanded(true)}>
              Voir les {visible.length} projets
            </button>
          )}
          <p className="pj-note">Projets institutionnels confidentiels : visuels d’illustration, sans capture d’un système en production ; état d’avancement et références communiqués sur demande.</p>

          <div className="of">
            <div className="of-head">
              <h3>Offres proposées</h3>
              <p>Solutions que SDS propose aux organisations et représentations.</p>
            </div>
            <ul className="of-list">
              {EUROPE_OFFERS.map((o, i) => (
                <li className="of-row" key={o.title}>
                  <span className="of-icon"><Icon name={OFFER_ICONS[i]} /></span>
                  <div className="of-txt">
                    <h4>{o.title}</h4>
                    <p>{o.text}</p>
                  </div>
                  <a className="of-link" href="#contact">Prendre rendez-vous <span aria-hidden="true">→</span></a>
                </li>
              ))}
            </ul>
          </div>

          <div className="pj-cta">
            <a className="pj-btn" href={waLink(PORTFOLIO_MSG)}>Demander le portfolio</a>
            <a className="pj-btn ghost" href={waLink()}>En parler sur WhatsApp</a>
          </div>
        </div>
      </section>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
