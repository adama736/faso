import { useRef } from 'react';
import { TICKER_WORDS } from '../../content/static';
import { useContent } from '../../hooks/useContent';
import { prefersReducedMotion } from '../../hooks/usePageEffects';
import { REFERENCE_COUNT } from './Apps';
import HeroNetwork from './HeroNetwork';
import HeroVisual from './HeroVisual';

const TRUST = [
  { label: 'Conformité réglementaire', icon: <><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></> },
  { label: 'Sécurité des données', icon: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></> },
  { label: 'Interopérabilité', icon: <><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" /></> },
  { label: 'Pilotage transparent', icon: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
];

export default function Hero() {
  const heroRef = useRef(null);
  const reduce = prefersReducedMotion();
  const countries = useContent('countries');
  const projects = useContent('projects');
  const figures = [
    { n: countries.length, label: 'pays d’intervention' },
    { n: projects.length, label: 'projets stratégiques' },
    { n: REFERENCE_COUNT, label: 'références' },
    { n: 20, label: 'ingénieurs' },
  ];

  // halo qui suit le pointeur
  const onPointerMove = reduce ? undefined : (e) => {
    const hr = heroRef.current, r = hr.getBoundingClientRect();
    hr.style.setProperty('--mx', e.clientX - r.left + 'px');
    hr.style.setProperty('--my', e.clientY - r.top + 'px');
  };

  return (
    <>
      <div className="hero" ref={heroRef} onPointerMove={onPointerMove}>
        <HeroNetwork />
        {!reduce && <div className="spot" />}
        <div className="wrap">
          <div className="hero-copy">
            <div className="eyebrow">Technologie · Finance · Innovation</div>
            <h1>Le numérique<br /> et la finance, <em>au service de l’avenir de l’Afrique.</em></h1>
            <p className="lead">Nous concevons, développons et exploitons des solutions numériques, financières et technologiques sécurisées pour les États, les institutions et les entreprises.</p>
            <div className="cta">
              <a className="btn" href="#contact">Parler à un expert</a>
              <a className="btn ghost" href="#vitrine">Nos réalisations →</a>
            </div>
            {/* chiffres clés : uniquement des valeurs vérifiables, tirées du contenu du site */}
            <dl className="hero-stats">
              {figures.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.n}</dd></div>)}
            </dl>
          </div>
          <HeroVisual />
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div>{[...TICKER_WORDS, ...TICKER_WORDS].map((w, i) => <span key={i}>{w} ◆</span>)}</div>
      </div>

      <div className="trust"><div className="wrap">
        {TRUST.map((t) => (
          <div key={t.label}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{t.icon}</svg>
            {t.label}
          </div>
        ))}
      </div></div>
    </>
  );
}
