import { PRINCIPLES, SECTORS, STEPS } from '../../content/static';
import Heading from '../common/Heading';
import '../../styles/solutions.css';

// Pictogrammes au trait, grille 24 × 24
const ICONS = {
  // secteurs
  public: <><path d="M3 21h18" /><path d="M4 9.5h16L12 4z" /><path d="M6.5 9.5v8.5M10.2 9.5v8.5M13.8 9.5v8.5M17.5 9.5v8.5" /></>,
  finance: <><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10.5h18" /><path d="M7 15h3.5" /><circle cx="16.5" cy="15" r="1.4" /></>,
  business: <><rect x="3" y="7.5" width="18" height="12.5" rx="2" /><path d="M9 7.5V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5v2" /><path d="M3 12.5h18" /><path d="M11 12.5v1.5h2v-1.5" /></>,
  network: <><circle cx="12" cy="5" r="2.2" /><circle cx="5" cy="18" r="2.2" /><circle cx="19" cy="18" r="2.2" /><circle cx="12" cy="13" r="2.2" /><path d="M12 7.2v3.6M10.3 14.4l-3.6 2.4M13.7 14.4l3.6 2.4" /></>,
  // engagements
  compliance: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4" /><path d="M9.8 13.5l1.8 1.8 3.4-3.6" /></>,
  security: <><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><rect x="9" y="11" width="6" height="5" rx="1" /><path d="M10.3 11V9.6a1.7 1.7 0 013.4 0V11" /></>,
  interop: <><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" /></>,
  governance: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /><circle cx="19.5" cy="5.5" r="2" /></>,
};

const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);

export default function Approach() {
  return (
    <>
      <section id="approche" className="alt">
        <div className="wrap">
          <Heading eyebrow="Méthode" title="Du cadrage à l’exploitation" sub="Cinq étapes, validées avec l’institution à chaque passage." />
          {/* frise : horizontale sur ordinateur, verticale sur mobile */}
          <ol className="tl">
            {STEPS.map((s, i) => (
              <li className="tl-step rv" key={s.title} style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="tl-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="tl-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="solutions" className="sol" aria-labelledby="sol-title">
        <div className="wrap">
          {/* en-tête éditorial : titre à gauche, introduction à droite */}
          <header className="sol-head rv">
            <div>
              <div className="eyebrow">Solutions par secteur</div>
              <h2 id="sol-title">Des solutions pour chaque secteur</h2>
            </div>
            <p className="sol-intro">
              SDS intervient comme partenaire technologique auprès de quatre grandes catégories d’acteurs,
              avec la même exigence de sécurité, de conformité et d’interopérabilité.
            </p>
          </header>

          {/* quatre secteurs : colonnes séparées par de fins filets */}
          <ul className="sol-grid">
            {SECTORS.map((s, i) => (
              <li className="sol-sector rv" key={s.title} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="sol-top">
                  <span className="sol-ic"><Icon name={s.icon} /></span>
                  <span className="sol-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="sol-list">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </li>
            ))}
          </ul>

          {/* engagements : piliers compacts sur une même bande */}
          <div className="gov rv" role="region" aria-labelledby="gov-title">
            <div className="gov-head">
              <h3 id="gov-title">Nos engagements et principes de gouvernance</h3>
              <p>Quatre principes guident chaque projet, du cadrage à l’exploitation.</p>
            </div>
            <ol className="gov-list">
              {PRINCIPLES.map((p) => (
                <li key={p.title}>
                  <span className="gov-ic"><Icon name={p.icon} /></span>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* conclusion institutionnelle */}
          <aside className="sol-close rv" aria-labelledby="close-title">
            <div className="eyebrow">Positionnement</div>
            <h3 id="close-title">Un partenaire technologique des institutions</h3>
            <p>
              Sahel Digital Système accompagne les États, les administrations, les institutions financières
              et les entreprises dans la conception, le déploiement et l’exploitation de solutions numériques
              adaptées à leurs enjeux stratégiques.
            </p>
            <a className="sol-link" href="#approche">Découvrir notre approche stratégique <span aria-hidden="true">→</span></a>
          </aside>
        </div>
      </section>
    </>
  );
}
