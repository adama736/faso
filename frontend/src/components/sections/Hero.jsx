import { useRef } from 'react';
import { PORTFOLIO_MSG, waLink } from '../../config/site';
import { TICKER_WORDS, ZONES } from '../../content/static';
import { prefersReducedMotion } from '../../hooks/usePageEffects';
import HeroNetwork from './HeroNetwork';

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Illustration d’une interface de pilotage numérique SDS">
      <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
      <div className="visual-map" aria-hidden="true">
        <svg viewBox="0 0 420 300" role="img" aria-label="Réseau numérique reliant plusieurs territoires africains">
          <defs><linearGradient id="mapGlow" x1="0" x2="1"><stop offset="0" stopColor="#F0A53A" /><stop offset="1" stopColor="#37C7D0" /></linearGradient></defs>
          <path d="M105 34 145 22 179 36 207 30 233 47 269 44 292 68 324 75 342 101 330 126 345 148 322 166 311 193 286 211 272 241 247 260 226 250 210 222 190 205 177 179 151 166 136 139 112 127 95 101 78 79Z" fill="#123D69" stroke="#8AB6D9" strokeWidth="2" opacity=".8" />
          <path d="M112 87 164 112 215 103 265 133 304 106M164 112 188 172 242 198 304 106M215 103 242 198 282 177" fill="none" stroke="url(#mapGlow)" strokeWidth="2" strokeDasharray="4 6" opacity=".9" />
          <g fill="#F0A53A"><circle cx="112" cy="87" r="5" /><circle cx="164" cy="112" r="5" /><circle cx="215" cy="103" r="5" /><circle cx="265" cy="133" r="5" /><circle cx="304" cy="106" r="5" /><circle cx="188" cy="172" r="4" /><circle cx="242" cy="198" r="4" /></g>
          <g fill="none" stroke="#37C7D0" opacity=".5"><circle cx="112" cy="87" r="15" /><circle cx="265" cy="133" r="15" /><circle cx="304" cy="106" r="15" /></g>
        </svg>
        <span className="map-label">Un réseau, des solutions</span>
      </div>
      <div className="dashboard">
        <div className="dash-top"><span className="dash-brand"><i /> SDS <small> DIGITAL SERVICES</small></span><span className="dash-dots">● ● ●</span></div>
        <div className="dash-body">
          <aside className="dash-side"><b>◈</b><i /><i /><i /><i /></aside>
          <div className="dash-main">
            <div className="dash-heading"><span>Vue de pilotage</span><small>APERÇU D’INTERFACE</small></div>
            <div className="dash-cards">
              <div><small>Services numériques</small><b>●</b><span>Plateformes</span></div>
              <div><small>Interopérabilité</small><b>↔</b><span>API &amp; intégrations</span></div>
              <div><small>Protection</small><b>✓</b><span>Sécurité</span></div>
            </div>
            <div className="dash-chart">
              <div className="chart-title">Activité des services <span>•••</span></div>
              <div className="chart-bars">
                {[34, 52, 43, 72, 61, 88, 76, 96].map((h, i) => <i key={i} style={{ height: h + '%' }} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="phone-card">
        <div className="phone-notch" /><div className="phone-logo">SDS<span>✦</span></div>
        <b>Solutions<br />digitales<br />&amp; financières</b><div className="phone-line" />
        <small>Connecter · Simplifier · Sécuriser</small>
      </div>
      <div className="visual-caption"><span /> Technologie · Finance · Digitalisation</div>
    </div>
  );
}

const TRUST = [
  { label: 'Conformité réglementaire', icon: <><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></> },
  { label: 'Sécurité des données', icon: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></> },
  { label: 'Interopérabilité', icon: <><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" /></> },
  { label: 'Pilotage transparent', icon: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
];

export default function Hero() {
  const heroRef = useRef(null);
  const reduce = prefersReducedMotion();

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
            <div className="eyebrow">Ouagadougou · Bamako · Afrique</div>
            <h1>Le numérique et la finance, <em>construits pour le Sahel.</em></h1>
            <p className="lead">SDS conçoit, développe, intègre et exploite des solutions informatiques et financières pour les administrations publiques, les banques, les établissements financiers, les entreprises et les organisations.</p>
            <div className="cta">
              <a className="btn" href={waLink(PORTFOLIO_MSG)}>↗ Demander le portfolio</a>
              <a className="btn ghost" href="#contact">▣ Prendre rendez-vous</a>
            </div>
            <div className="zones-label">Zones d’intervention</div>
            <ul className="zones" style={{ marginTop: '.6rem' }}>
              {ZONES.map((z) => <li key={z.name} className={z.hq ? 'hq' : undefined}>{z.name}</li>)}
            </ul>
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
