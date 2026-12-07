import { useEffect, useRef, useState } from 'react';
import { SLIDES } from '../../content/static';
import { useContent } from '../../hooks/useContent';
import { prefersReducedMotion } from '../../hooks/usePageEffects';
import Flag from '../common/Flag';
import '../../styles/showcase.css';

const DURATION = 8000; // 8 s par diapositive : défilement modéré
const TICK = 100;

const Svg = ({ children, size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const DOMAIN_ICONS = {
  Paiements: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18M7 14.5h4" /></>,
  Administration: <><path d="M3 20h18M4.5 9.5 12 4l7.5 5.5" /><path d="M6.5 10v7M10.2 10v7M13.8 10v7M17.5 10v7" /></>,
  Identité: <><rect x="4" y="5.5" width="16" height="13" rx="2" /><circle cx="10" cy="11" r="2" /><path d="M7 16c.6-1.6 1.7-2.3 3-2.3s2.4.7 3 2.3M15 10h2.5M15 13h2.5" /></>,
  Mobilité: <><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /><path d="M3.5 17.5V8h11v9.5M14.5 11h3.5l2.5 3v3.5M8.8 17.5h6.4" /></>,
  Technologies: <><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5" /></>,
};

/* ---------- visuels (illustrations de présentation, pas des captures) ---------- */

function WalletVisual() {
  return (
    <div className="gx-phone">
      <div className="gx-notch" />
      <div className="gx-scr">
        <div className="gx-row"><b>Portefeuille</b><span className="gx-pill">FCFA</span></div>
        <div className="gx-qr" aria-hidden="true">
          {Array.from({ length: 49 }, (_, i) => <i key={i} className={(i * 37 + (i >> 2)) % 3 ? '' : 'on'} />)}
        </div>
        <p className="gx-cap">Paiement par QR Code</p>
        <div className="gx-actions">
          {['Payer', 'Recevoir', 'Transférer'].map((a) => <span key={a}>{a}</span>)}
        </div>
        <ul className="gx-ops">
          <li><Svg size={14}><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 9h2v2H9zM13 13h2v2h-2z" /></Svg>Paiement marchand<em>QR Code</em></li>
          <li><Svg size={14}><path d="M5 9h12l-3-3M19 15H7l3 3" /></Svg>Transfert<em>Mobile Money</em></li>
          <li><Svg size={14}><path d="M12 3 19 6v5.5c0 4.3-3 7.5-7 9-4-1.5-7-4.7-7-9V6z" /><path d="m9.2 12 2 2 3.6-4" /></Svg>Vérification<em>KYC</em></li>
        </ul>
      </div>
    </div>
  );
}

function StackVisual() {
  const rows = [
    ['Applications web et mobiles', <><rect x="3" y="4" width="13" height="10" rx="1.5" /><rect x="16" y="9" width="5" height="11" rx="1.2" /><path d="M7 18h6" /></>],
    ['API et intégrations', <><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" /></>],
    ['Data et intelligence artificielle', <><ellipse cx="12" cy="6" rx="7" ry="2.5" /><path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" /></>],
    ['Cloud et infrastructures', <><path d="M7 18h10.5a4 4 0 00.6-8A6 6 0 006.4 9.5 4.3 4.3 0 007 18z" /></>],
  ];
  return (
    <div className="gx-stack">
      <div className="gx-layers">
        {rows.map(([label, icon]) => (
          <div className="gx-layer" key={label}><span className="gx-ic"><Svg>{icon}</Svg></span>{label}</div>
        ))}
      </div>
      <div className="gx-side"><Svg><path d="M12 3 19 6v5.5c0 4.3-3 7.5-7 9-4-1.5-7-4.7-7-9V6z" /></Svg><span>Cybersécurité</span></div>
    </div>
  );
}

function ProjectsVisual({ projects }) {
  const shown = projects.slice(0, 5);
  const more = projects.length - shown.length;
  return (
    <div className="gx-panel">
      <ul className="gx-projects">
        {shown.map((p) => (
          <li key={p.id}>
            <span className="gx-ic"><Svg>{DOMAIN_ICONS[p.domain] || DOMAIN_ICONS.Technologies}</Svg></span>
            <span className="gx-pj"><b>{p.name}</b><small>{p.domain}</small></span>
          </li>
        ))}
      </ul>
      {more > 0 && <p className="gx-more">et {more} autre{more > 1 ? 's' : ''} projet{more > 1 ? 's' : ''} dans notre portefeuille</p>}
    </div>
  );
}

function CountriesVisual({ countries }) {
  return (
    <div className="gx-panel">
      <ul className="gx-countries">
        {countries.map((c) => (
          <li key={c.id} className={c.is_headquarters ? 'hq' : undefined}>
            <Flag country={c.name} className="gx-flag" />
            <span>{c.name}</span>
            {c.is_headquarters && <em>Bureau</em>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Diaporama « SDS en un coup d'œil ». */
export default function Showcase() {
  const projects = useContent('projects');
  const countries = useContent('countries');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => prefersReducedMotion()); // pas de défilement automatique si moins d'animations
  const [hold, setHold] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const rootRef = useRef(null);
  const startX = useRef(null);

  const n = SLIDES.length;
  const go = (k) => { setIndex((k + n) % n); setElapsed(0); };

  useEffect(() => {
    const io = new IntersectionObserver((es) => setOffscreen(!es[0].isIntersecting));
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  // minuterie : avance seulement si visible, non survolé, non en pause et onglet actif
  const running = !paused && !hold && !offscreen;
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      if (document.hidden) return;
      setElapsed((e) => e + TICK);
    }, TICK);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (elapsed >= DURATION) go(index + 1);
  }, [elapsed]); // eslint-disable-line react-hooks/exhaustive-deps

  const tagsFor = (s) => {
    if (s.tags) return s.tags;
    if (s.visual === 'projects') return [...new Set(projects.map((p) => p.domain))];
    if (s.visual === 'countries') return countries.filter((c) => c.is_headquarters).map((c) => `Bureau : ${c.name}`);
    return [];
  };

  const visual = (s) => {
    if (s.visual === 'wallet') return <WalletVisual />;
    if (s.visual === 'stack') return <StackVisual />;
    if (s.visual === 'projects') return <ProjectsVisual projects={projects} />;
    return <CountriesVisual countries={countries} />;
  };

  return (
    <div className="gx" id="show" ref={rootRef} role="region" aria-roledescription="carrousel"
      aria-label="SDS en un coup d’œil"
      onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
      }}>
      <div className="wrap">
        <div className="gx-head"><div className="eyebrow">En images</div><h2>SDS en un coup d’œil</h2></div>
        <div className="gx-stage"
          onPointerDown={(e) => { startX.current = e.clientX; }}
          onPointerUp={(e) => {
            if (startX.current !== null && Math.abs(e.clientX - startX.current) > 50) go(index + (e.clientX < startX.current ? 1 : -1));
            startX.current = null;
          }}>
          {SLIDES.map((s, k) => (
            <article key={s.title} className={'gx-slide' + (k === index ? ' on' : '')} role="group" aria-roledescription="diapositive"
              aria-label={`${k + 1} sur ${n} : ${s.tag}`} aria-hidden={k !== index} inert={k !== index ? '' : undefined}>
              <div className="gx-copy">
                <span className="gx-tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="gx-tags">{tagsFor(s).map((t) => <li key={t}>{t}</li>)}</ul>
                <a className="gx-cta" href={s.cta.href}>{s.cta.label} <span aria-hidden="true">→</span></a>
              </div>
              <figure className={'gx-visual ' + s.visual}>
                {visual(s)}
                {(s.visual === 'wallet' || s.visual === 'stack') && <figcaption>Illustration de présentation</figcaption>}
              </figure>
            </article>
          ))}
        </div>

        <div className="gx-ctl">
          <button type="button" className="gx-b" aria-label="Diapositive précédente" onClick={() => go(index - 1)}>
            <Svg size={16}><path d="M15 5l-7 7 7 7" /></Svg>
          </button>
          <div className="gx-dots">
            {SLIDES.map((s, k) => (
              <button type="button" key={s.title} aria-label={`Aller à la diapositive ${k + 1} : ${s.tag}`}
                aria-current={k === index} onClick={() => go(k)}>
                <span style={k === index ? { transform: `scaleX(${Math.min(1, elapsed / DURATION)})` } : k < index ? { transform: 'scaleX(1)' } : undefined} />
              </button>
            ))}
          </div>
          <span className="gx-count" aria-hidden="true">{String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
          <button type="button" className="gx-b" onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Reprendre le défilement' : 'Mettre en pause le défilement'}>
            {paused
              ? <Svg size={16}><path d="M8 5.5v13l10-6.5z" /></Svg>
              : <Svg size={16}><path d="M9 5.5v13M15 5.5v13" /></Svg>}
          </button>
          <button type="button" className="gx-b" aria-label="Diapositive suivante" onClick={() => go(index + 1)}>
            <Svg size={16}><path d="M9 5l7 7-7 7" /></Svg>
          </button>
        </div>
      </div>
    </div>
  );
}
