// Illustration de la bannière : écran de pilotage + smartphone fintech.
// Tout est dimensionné en « em » : la composition entière s'adapte à la largeur
// disponible (voir .hv-stage dans additions.css). Valeurs d'illustration uniquement.

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);

const DOMAINS = [
  { label: 'Digitalisation', sub: 'Plateformes', tone: 'gold', spark: 'M0 18 L10 14 L20 15 L30 9 L40 11 L50 5 L60 6',
    icon: <><path d="M3 21h18" /><path d="M4 10h16L12 4z" /><path d="M7 10v8M12 10v8M17 10v8" /></> },
  { label: 'Fintech', sub: 'Paiements', tone: 'teal', spark: 'M0 16 L10 17 L20 11 L30 12 L40 7 L50 8 L60 3',
    icon: <><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10h18" /><path d="M15.5 14.5h2.5" /></> },
  { label: 'IA', sub: 'Automatisation', tone: 'blue', spark: 'M0 19 L10 15 L20 16 L30 12 L40 13 L50 8 L60 9',
    icon: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></> },
  { label: 'Infra IT', sub: 'Cloud & sécurité', tone: 'violet', spark: 'M0 14 L10 12 L20 13 L30 10 L40 9 L50 9 L60 6',
    icon: <><path d="M7 18a4.5 4.5 0 01-.6-9A6 6 0 0118 10a4 4 0 01-1 8z" /></> },
];

// icônes de la barre latérale : accueil, modules, statistiques, sécurité, réglages
const SIDE = [
  <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /></>,
  <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  <><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /></>,
  <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></>,
];

const MODULES =['Identité numérique', 'Paiements & API', 'Cybersécurité'];

export default function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Illustration : console de pilotage et application mobile SDS">
      <div className="hv-stage" aria-hidden="true">
        <div className="hv-glow" />
        <div className="hv-floor" />

        {/* écran de pilotage */}
        <div className="hv-screen">
          <div className="hv-bar">
            <span className="hv-dots"><i /><i /><i /></span>
            <span className="hv-title">Console SDS</span>
            <span className="hv-tag">Aperçu d’interface</span>
          </div>
          <div className="hv-body">
            <aside className="hv-side">
              <b>SDS</b>
              {SIDE.map((d, i) => <span key={i} className={i === 0 ? 'on' : undefined}><Icon d={d} /></span>)}
            </aside>
            <div className="hv-main">
              <div className="hv-head">
                <strong>Tableau de pilotage</strong>
                <span className="hv-live"><i />En service</span>
              </div>
              <div className="hv-kpis">
                {DOMAINS.map((d) => (
                  <div className={'hv-kpi ' + d.tone} key={d.label}>
                    <span className="hv-ic"><Icon d={d.icon} /></span>
                    <b>{d.label}</b>
                    <small>{d.sub}</small>
                    <svg className="hv-spark" viewBox="0 0 60 22" preserveAspectRatio="none"><path d={d.spark} /></svg>
                  </div>
                ))}
              </div>
              <div className="hv-row">
                <div className="hv-mods">
                  <b>Modules</b>
                  {MODULES.map((m) => <span key={m}><i />{m}</span>)}
                  <div className="hv-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" /><circle cx="18" cy="18" r="15" className="on" /></svg><small>Conformité</small></div>
                </div>
                <div className="hv-chart">
                  <div className="hv-ct"><b>Activité des services</b></div>
                  <svg className="hv-plot" viewBox="0 0 300 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="hvA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3cc4be" stopOpacity=".38" /><stop offset="1" stopColor="#3cc4be" stopOpacity="0" /></linearGradient>
                    </defs>
                    {[20, 45, 70].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} className="hv-grid" />)}
                    <path d="M0 78 C30 70 50 74 75 62 S120 50 150 52 S200 34 225 38 S275 20 300 16 V100 H0Z" fill="url(#hvA)" />
                    <path d="M0 78 C30 70 50 74 75 62 S120 50 150 52 S200 34 225 38 S275 20 300 16" className="hv-l2" />
                    <path d="M0 88 C35 84 55 80 80 76 S130 70 155 64 S205 58 230 50 S280 44 300 40" className="hv-l1" />
                    <circle cx="225" cy="38" r="4.5" className="hv-pt" />
                  </svg>
                  <div className="hv-x"><span>Jan</span><span>Fév</span><span>Mar</span><span>Avr</span><span>Mai</span><span>Juin</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* smartphone fintech */}
        <div className="hv-phone">
          <div className="hv-island" />
          <div className="hv-app">
            <div className="hv-status"><span>9:41</span><span className="hv-sig"><i /><i /><i /><b /></span></div>
            <div className="hv-app-top">
              <span className="hv-logo">SDS</span>
              <span>Portefeuille</span>
            </div>
            <div className="hv-balance">
              <small>Solde disponible</small>
              <b>245 000 <em>FCFA</em></b>
            </div>
            <div className="hv-actions">
              {[['Envoyer', <path key="a" d="M5 12h14M13 6l6 6-6 6" />], ['Recevoir', <path key="b" d="M19 12H5M11 6l-6 6 6 6" />],
                ['Payer', <><rect key="c" x="4" y="4" width="6" height="6" /><rect key="d" x="14" y="4" width="6" height="6" /><rect key="e" x="4" y="14" width="6" height="6" /><path key="f" d="M14 14h2v2h-2zM18 18h2v2h-2z" /></>]].map(([l, d]) => (
                <span key={l}><i><Icon d={d} /></i>{l}</span>
              ))}
            </div>
            <div className="hv-tx">
              <small>Opérations récentes</small>
              <p><i className="in" />Mobile Money<b className="in">+25 000</b></p>
              <p><i />Paiement QR<b>−8 500</b></p>
              <p><i />Facture<b>−12 000</b></p>
            </div>
            <nav className="hv-tabs">
              {SIDE.slice(0, 4).map((d, i) => <span key={i} className={i === 0 ? 'on' : undefined}><Icon d={d} /></span>)}
            </nav>
          </div>
        </div>

        {/* étiquette flottante */}
        <div className="hv-badge">
          <span className="hv-shield"><Icon d={<><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>} /></span>
          <span><b>Transaction sécurisée</b><small>Chiffrement de bout en bout</small></span>
        </div>
      </div>
    </div>
  );
}
