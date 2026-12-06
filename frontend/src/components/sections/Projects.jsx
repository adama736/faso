import { useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO_MSG, waLink } from '../../config/site';
import { EUROPE_OFFERS } from '../../content/static';
import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';

const ALL = 'Tous';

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
      <section id="vitrine" className="alt">
        <div className="wrap">
          <Heading eyebrow="Portefeuille" title="Projets stratégiques de digitalisation"
            sub="Identité, paiements, administration, mobilité : filtrez par domaine et ouvrez chaque fiche pour le détail." />
          <div className="chips" role="group" aria-label="Filtrer les projets">
            {domains.map((d) => (
              <button key={d} className="chip" aria-pressed={d === domain} onClick={() => setDomain(d)}>{d}</button>
            ))}
          </div>
          <div className={'grid' + (expanded ? '' : ' collapsed')}>
            {visible.map((p) => (
              <button key={p.id} className="proj" onClick={() => setSelected(p)}>
                <div className="pic" data-k={p.code} style={{ '--c1': p.colors[0], '--c2': p.colors[1] }} />
                <span className="tag">{p.domain}</span>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <span className="more">Ouvrir la fiche →</span>
              </button>
            ))}
          </div>
          {!expanded && visible.length > 4 && (
            <button className="btn ghost proj-more" onClick={() => setExpanded(true)}>
              Voir les {visible.length} projets
            </button>
          )}
          <h3 className="offers-title">Offres proposées</h3>
          <p className="note offers-note">Solutions que SDS propose aux organisations et représentations.</p>
          <div className="mini offers">
            {EUROPE_OFFERS.map((o) => (
              <div className="card" key={o.title}>
                <span className="tag">Offre</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
                <div><a className="btn small" href="#contact">Prendre rendez-vous</a></div>
              </div>
            ))}
          </div>
          <p className="note">Projets institutionnels confidentiels : visuels d’illustration, sans capture d’un système en production ; état d’avancement et références communiqués sur demande.</p>
          <div className="cta">
            <a className="btn" href={waLink(PORTFOLIO_MSG)}>Demander le portfolio</a>
            <a className="btn ghost" href={waLink()} style={{ color: 'var(--ink)' }}>En parler sur WhatsApp</a>
          </div>
        </div>
      </section>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
