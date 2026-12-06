import '../../styles/hero-visual.css';

// Illustration de la bannière : console de pilotage SDS + application portefeuille.
// Tout est en « em » : la composition s'adapte d'un bloc à la largeur disponible.
// Les valeurs affichées sont des données de démonstration (mention dans l'en-tête de la console).

const I = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const P = {
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  layers: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></>,
  card: <><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10h18" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  cloud: <path d="M7 18a4.5 4.5 0 01-.6-9A6 6 0 0118 10a4 4 0 01-1 8z" />,
  shield: <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0113 0" /><path d="M16 4.5a3.5 3.5 0 010 7M18 14a6 6 0 014 6" /></>,
  bars: <path d="M5 20v-6M10 20V8M15 20v-9M20 20V4" />,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></>,
  bank: <><path d="M3 21h18" /><path d="M4 10h16L12 4z" /><path d="M7 10v8M12 10v8M17 10v8" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>,
  bell: <><path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 004 0" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0116 0" /></>,
  clock: <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" /></>,
  right: <path d="M5 12h14M13 6l6 6-6 6" />,
  left: <path d="M19 12H5M11 6l-6 6 6 6" />,
  qr: <><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><path d="M14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2" /></>,
  plus: <><circle cx="12" cy="12" r="8" /><path d="M12 8v8M8 12h8" /></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  file: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  home: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  check: <path d="M9 12l2 2 4-4" />,
};

const NAV = [['chart', 'Tableau de bord'], ['layers', 'Digitalisation'], ['card', 'Fintech'], ['chip', 'IA & Automatisation'],
  ['cloud', 'Infrastructure'], ['shield', 'Sécurité'], ['users', 'Utilisateurs'], ['bars', 'Rapports & BI'], ['gear', 'Paramètres']];

const DOMAINS = [
  { t: 'Digitalisation', s: 'Plateformes & SI', c: 'gold', i: 'bank', d: 'M0 18 C10 16 15 17 22 13 S38 12 45 9 S55 7 60 5' },
  { t: 'Fintech', s: 'Paiements & Wallet', c: 'teal', i: 'card', d: 'M0 17 C10 17 16 12 24 13 S38 9 46 9 S55 5 60 4' },
  { t: 'IA', s: 'Automatisation', c: 'blue', i: 'chip', d: 'M0 18 C8 15 16 16 24 13 S36 13 44 10 S54 9 60 7' },
  { t: 'Infrastructure', s: 'Cloud & Hébergement', c: 'violet', i: 'cloud', d: 'M0 15 C10 14 18 15 26 12 S40 11 48 9 S56 8 60 6' },
];

const SPLIT = [['Paiements', 45, '#2F74B5'], ['Identité', 20, '#18A99C'], ['Services IA', 15, '#7C5FD6'], ['Autres', 20, '#F0A53A']];

function Donut() {
  let acc = 0;
  return (
    <svg className="cx-donut" viewBox="0 0 42 42">
      {SPLIT.map(([n, v, col]) => {
        const el = <circle key={n} cx="21" cy="21" r="15.9" fill="none" stroke={col} strokeWidth="6"
          strokeDasharray={`${v - 1.2} ${100 - v + 1.2}`} strokeDashoffset={25 - acc} pathLength="100" />;
        acc += v;
        return el;
      })}
    </svg>
  );
}

export default function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Illustration : console de pilotage SDS et application portefeuille, données de démonstration">
      <div className="cx-stage" aria-hidden="true">
        <div className="cx-glow" /><div className="cx-floor" />

        {/* console de pilotage */}
        <div className="cx-screen">
          <header className="cx-top">
            <span className="cx-logo">SDS</span>
            <span className="cx-brand"><b>Console SDS</b><small>Plateforme de pilotage unifiée</small></span>
            <span className="cx-tools">
              <i><I>{P.search}</I></i>
              <i className="dot"><I>{P.bell}</I></i>
              <span className="cx-admin"><i><I>{P.user}</I></i>Admin SDS</span>
            </span>
          </header>
          <div className="cx-body">
            <nav className="cx-nav">
              {NAV.map(([k, l], n) => <span key={l} className={n === 0 ? 'on' : undefined}><I>{P[k]}</I>{l}</span>)}
            </nav>
            <main className="cx-main">
              <div className="cx-head">
                <div><strong>Tableau de pilotage</strong><small>Vue globale des services · données de démonstration</small></div>
                <span className="cx-live"><i />En service</span>
              </div>
              <div className="cx-domains">
                {DOMAINS.map((d) => (
                  <div className={'cx-dom ' + d.c} key={d.t}>
                    <span className="cx-ic"><I>{P[d.i]}</I></span>
                    <b>{d.t}</b><small>{d.s}</small>
                    <svg className="cx-spark" viewBox="0 0 60 22" preserveAspectRatio="none"><path d={d.d} /></svg>
                  </div>
                ))}
              </div>
              <div className="cx-metrics">
                <div><i><I>{P.user}</I></i><span><small>Utilisateurs actifs</small><b>1 248 320</b><em>+12,6 %</em></span></div>
                <div><i><I>{P.card}</I></i><span><small>Transactions</small><b>4 320 000</b><em>+18,4 %</em></span></div>
                <div><i><I>{P.clock}</I></i><span><small>Disponibilité</small><b>99,95 %</b><u /></span></div>
              </div>
              <div className="cx-row">
                <div className="cx-card cx-area">
                  <div className="cx-ct"><b>Activité des services</b><span><i className="b" />Transactions<i className="g" />Utilisateurs</span></div>
                  <div className="cx-plotwrap">
                    <div className="cx-y"><span>400K</span><span>300K</span><span>200K</span><span>100K</span><span>0</span></div>
                    <svg className="cx-plot" viewBox="0 0 300 120" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="cxB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A9BE8" stopOpacity=".4" /><stop offset="1" stopColor="#4A9BE8" stopOpacity="0" /></linearGradient>
                        <linearGradient id="cxG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0A53A" stopOpacity=".28" /><stop offset="1" stopColor="#F0A53A" stopOpacity="0" /></linearGradient>
                      </defs>
                      {[0, 30, 60, 90, 119].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} className="cx-grid" />)}
                      <path d="M0 92 C25 80 45 84 70 74 S110 70 135 72 S175 60 200 58 S245 48 265 40 S290 22 300 18 V120 H0Z" fill="url(#cxB)" />
                      <path d="M0 106 C30 100 50 96 75 94 S120 90 145 86 S190 82 215 74 S260 70 300 60 V120 H0Z" fill="url(#cxG)" />
                      <path d="M0 92 C25 80 45 84 70 74 S110 70 135 72 S175 60 200 58 S245 48 265 40 S290 22 300 18" className="cx-lb" />
                      <path d="M0 106 C30 100 50 96 75 94 S120 90 145 86 S190 82 215 74 S260 70 300 60" className="cx-lg" />
                    </svg>
                  </div>
                  <div className="cx-x"><span>Jan</span><span>Fév</span><span>Mar</span><span>Avr</span><span>Mai</span><span>Juin</span></div>
                </div>
                <div className="cx-card cx-split">
                  <b>Répartition des services</b>
                  <div className="cx-split-in">
                    <div className="cx-donut-w"><Donut /><span><b>4,32 M</b><small>Ops</small></span></div>
                    <ul>{SPLIT.map(([n, v, col]) => <li key={n}><i style={{ background: col }} />{n}<b>{v} %</b></li>)}</ul>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>

        {/* application portefeuille */}
        <div className="cx-phone">
          <div className="cx-island" />
          <div className="cx-app">
            <div className="cx-status"><span>9:41</span><span className="cx-sig"><i /><i /><i /><b /></span></div>
            <div className="cx-app-head">
              <span className="cx-logo sm">SDS</span>
              <span><b>Portefeuille</b><small>Votre solution de paiement digitale</small></span>
            </div>
            <div className="cx-bal">
              <small>Solde disponible <I>{P.eye}</I></small>
              <b>245 000 <em>FCFA</em></b>
            </div>
            <div className="cx-acts">
              {[['right', 'Envoyer'], ['left', 'Recevoir'], ['qr', 'Payer QR'], ['plus', 'Recharger']].map(([k, l]) => (
                <span key={l}><i><I>{P[k]}</I></i>{l}</span>
              ))}
            </div>
            <div className="cx-ops">
              <div className="cx-ops-h"><b>Opérations récentes</b><small>Voir tout</small></div>
              <p><i><I>{P.plus}</I></i><span><b>Mobile Money</b><small>Hier, 14:20</small></span><em className="in">+25 000 FCFA</em></p>
              <p><i><I>{P.qr}</I></i><span><b>Paiement QR</b><small>Hier, 11:05</small></span><em>−8 500 FCFA</em></p>
              <p><i><I>{P.file}</I></i><span><b>Facture</b><small>Avant-hier, 18:30</small></span><em>−12 000 FCFA</em></p>
            </div>
            <nav className="cx-tabs">
              {[['home', 'Accueil'], ['grid', 'Services'], ['card', 'Cartes'], ['user', 'Profil']].map(([k, l], n) => (
                <span key={l} className={n === 0 ? 'on' : undefined}><I>{P[k]}</I>{l}</span>
              ))}
            </nav>
          </div>
        </div>

        {/* étiquette sécurité */}
        <div className="cx-badge">
          <span className="cx-shield"><I>{P.shield}{P.check}</I></span>
          <span><b>Transaction sécurisée</b><small>Chiffrement de bout en bout</small></span>
        </div>
      </div>
    </div>
  );
}
