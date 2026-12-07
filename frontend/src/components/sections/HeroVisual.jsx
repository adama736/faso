import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../hooks/usePageEffects';
import '../../styles/hero-visual.css';

// Bannière : démonstration animée de l'écosystème SDS.
// Console de pilotage (module actif) + application portefeuille, synchronisées toutes les 5 secondes.
// Tout est en « em » : la composition s'adapte d'un bloc à la largeur disponible.
// TOUTES LES VALEURS SONT DES DONNÉES DE DÉMONSTRATION (mention affichée dans la console et sur le téléphone).

const DELAY = 5000;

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
  ok: <><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.2l2.4 2.4 4.6-4.8" /></>,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>,
  finger: <><path d="M12 4a7 7 0 00-7 7v2" /><path d="M19 13v-2a7 7 0 00-3.5-6" /><path d="M12 8a3 3 0 00-3 3v3a8 8 0 001.5 4.7" /><path d="M15 11a3 3 0 00-3-3" /><path d="M15 11v2.5a9 9 0 01-1 4" /><path d="M12 11v3a5 5 0 001 3" /></>,
};

// Menu de la console : les six modules de la démonstration + entrées fixes
const NAV = [['chart', 'Tableau de bord'], ['layers', 'Digitalisation'], ['card', 'Fintech'], ['chip', 'IA & Data'],
  ['cloud', 'Cloud & DevOps'], ['shield', 'Cybersécurité'], ['bank', 'Administration'], ['bars', 'Rapports & BI'], ['gear', 'Paramètres']];

const TILE_COLORS = ['gold', 'teal', 'blue', 'violet'];
const SPLIT_COLORS = ['#2F74B5', '#18A99C', '#7C5FD6', '#F0A53A'];
const SPARKS = [
  [.2, .3, .28, .45, .5, .62, .78], [.25, .22, .4, .38, .55, .6, .74],
  [.3, .35, .32, .42, .48, .5, .66], [.18, .28, .34, .3, .46, .58, .7],
];

// Six modules. Valeurs fictives, à titre de démonstration uniquement.
const MODULES = [
  {
    title: 'Digitalisation', nav: 1, color: '#0EA5E9',
    tiles: [['Dossiers', 'GED & archives', 'file'], ['Workflows', 'Circuits validés', 'layers'], ['Portails', 'Services en ligne', 'grid'], ['Intégrations', 'API & interop.', 'chip']],
    metrics: [
      { i: 'file', l: 'Dossiers traités', v: 182450, live: 6, delta: '+9,8 %' },
      { i: 'clock', l: 'Délai moyen', v: 2.4, d: 1, suf: ' j', delta: '−35 %' },
      { i: 'layers', l: 'Numérisation', v: 87, suf: ' %', bar: true },
    ],
    chart: { t: 'Dossiers traités', lg: ['Dossiers', 'En ligne'], y: ['40K', '30K', '20K', '10K', '0'],
      a: [.32, .4, .38, .52, .58, .7, .8], b: [.18, .22, .28, .34, .43, .5, .62] },
    split: { t: 'Canaux de dépôt', c: '182 K', u: 'Dossiers', seg: [['Web', 52], ['Mobile', 28], ['Guichet', 12], ['API', 8]] },
    phone: 'requests', app: ['Démarches', 'Suivi de vos dossiers'], tab: 1,
    note: ['ok', 'Dossier délivré', 'Acte de naissance · à l’instant'],
    badge: ['Signature électronique', 'Documents horodatés'],
  },
  {
    title: 'Fintech & paiements', nav: 2, color: '#18A99C',
    tiles: [['Wallet', 'Portefeuilles', 'card'], ['Paiement QR', 'Marchands', 'qr'], ['Mobile Money', 'Opérateurs', 'plus'], ['Multidevises', 'FCFA · EUR · USD', 'bank']],
    metrics: [
      { i: 'card', l: 'Transactions', v: 4320000, live: 40, delta: '+18,4 %' },
      { i: 'bank', l: 'Volume (FCFA)', v: 12.8, d: 1, suf: ' Md', delta: '+11,2 %' },
      { i: 'ok', l: 'Taux de succès', v: 99.2, d: 1, suf: ' %', bar: true },
    ],
    chart: { t: 'Flux de paiements', lg: ['Transactions', 'Encaissements'], y: ['400K', '300K', '200K', '100K', '0'],
      a: [.25, .38, .34, .48, .5, .64, .84], b: [.12, .16, .2, .24, .3, .36, .48] },
    split: { t: 'Moyens de paiement', c: '4,32 M', u: 'Ops', seg: [['Mobile', 45], ['QR Code', 25], ['Carte', 18], ['Virement', 12]] },
    phone: 'wallet', app: ['Portefeuille', 'Paiement digital'], tab: 0,
    note: ['plus', 'Paiement reçu', '+25 000 FCFA · Mobile Money'],
    badge: ['Transaction sécurisée', 'Chiffrement de bout en bout'],
  },
  {
    title: 'Intelligence artificielle', nav: 3, color: '#7C5FD6',
    tiles: [['Anti-fraude', 'Scoring temps réel', 'shield'], ['Assistant', 'Réponses auto.', 'chip'], ['Prévisions', 'Analyse prédictive', 'bars'], ['Documents', 'Extraction auto.', 'file']],
    metrics: [
      { i: 'chip', l: 'Requêtes IA', v: 856400, live: 12, delta: '+24,1 %' },
      { i: 'shield', l: 'Fraudes évitées', v: 1284, delta: '+31,5 %' },
      { i: 'ok', l: 'Précision', v: 96.8, d: 1, suf: ' %', bar: true },
    ],
    chart: { t: 'Volume d’analyses', lg: ['Analyses', 'Alertes'], y: ['100K', '75K', '50K', '25K', '0'],
      a: [.2, .26, .4, .46, .62, .7, .86], b: [.3, .28, .26, .24, .22, .2, .16] },
    split: { t: 'Cas d’usage', c: '856 K', u: 'Requêtes', seg: [['Fraude', 38], ['Assistant', 30], ['Documents', 20], ['Prévisions', 12]] },
    phone: 'insights', app: ['Analyse IA', 'Vos dépenses du mois'], tab: 0,
    note: ['chip', 'Conseil personnalisé', 'Budget transport : −12 % ce mois'],
    badge: ['Analyse en temps réel', 'Modèle de détection actif'],
  },
  {
    title: 'Cloud & DevOps', nav: 4, color: '#2F74B5',
    tiles: [['Conteneurs', 'Orchestration', 'cloud'], ['CI/CD', 'Pipelines', 'layers'], ['Supervision', 'Métriques & alertes', 'bars'], ['Sauvegardes', 'Plan de reprise', 'clock']],
    metrics: [
      { i: 'cloud', l: 'Requêtes API', v: 9640000, live: 90, delta: '+14,3 %' },
      { i: 'layers', l: 'Déploiements', v: 248, delta: '+22 %' },
      { i: 'clock', l: 'Disponibilité', v: 99.95, d: 2, suf: ' %', bar: true },
    ],
    chart: { t: 'Charge des services', lg: ['Requêtes', 'Latence'], y: ['10M', '7,5M', '5M', '2,5M', '0'],
      a: [.4, .55, .48, .66, .6, .74, .82], b: [.22, .2, .24, .18, .2, .16, .15] },
    split: { t: 'Ressources', c: '64', u: 'Services', seg: [['Calcul', 40], ['Stockage', 25], ['Réseau', 20], ['Données', 15]] },
    phone: 'transfer', app: ['Transfert', 'Envoi instantané'], tab: 0,
    note: ['bolt', 'Transfert confirmé', 'Traité en 0,8 seconde'],
    badge: ['Haute disponibilité', 'Déploiement continu'],
  },
  {
    title: 'Cybersécurité', nav: 5, color: '#16A34A',
    tiles: [['Identités', 'Accès & rôles', 'user'], ['Chiffrement', 'Données protégées', 'lock'], ['Surveillance', 'Journal des accès', 'eye'], ['Contrôles', 'Politiques', 'gear']],
    metrics: [
      { i: 'lock', l: 'Accès vérifiés', v: 2140000, live: 25, delta: '+8,7 %' },
      { i: 'shield', l: 'Menaces', v: 12480, delta: '+5,2 %' },
      { i: 'ok', l: 'Conformité', v: 98, suf: ' %', bar: true },
    ],
    chart: { t: 'Événements de sécurité', lg: ['Connexions', 'Alertes'], y: ['300K', '225K', '150K', '75K', '0'],
      a: [.3, .42, .4, .5, .56, .62, .74], b: [.26, .3, .22, .25, .18, .2, .14] },
    split: { t: 'Alertes bloquées', c: '12,4 K', u: 'Alertes', seg: [['Phishing', 34], ['Force brute', 28], ['Malware', 22], ['Autres', 16]] },
    phone: 'secure', app: ['Sécurité', 'Validation sécurisée'], tab: 3,
    note: ['lock', 'Connexion sécurisée', 'Nouvel appareil vérifié'],
    badge: ['Authentification forte', 'Double facteur activé'],
  },
  {
    title: 'Administration numérique', nav: 6, color: '#F0A53A',
    tiles: [['État civil', 'Actes en ligne', 'file'], ['Identité', 'Cartes & titres', 'user'], ['Fiscalité', 'Taxes & timbres', 'bank'], ['Consulaire', 'Rendez-vous', 'clock']],
    metrics: [
      { i: 'users', l: 'Usagers inscrits', v: 1248320, live: 8, delta: '+12,6 %' },
      { i: 'file', l: 'Démarches', v: 486900, delta: '+19,3 %' },
      { i: 'ok', l: 'Satisfaction', v: 94, suf: ' %', bar: true },
    ],
    chart: { t: 'Démarches par mois', lg: ['Démarches', 'Paiements'], y: ['100K', '75K', '50K', '25K', '0'],
      a: [.3, .36, .44, .5, .58, .66, .78], b: [.2, .26, .3, .38, .42, .5, .6] },
    split: { t: 'Services demandés', c: '487 K', u: 'Démarches', seg: [['État civil', 36], ['Identité', 27], ['Fiscalité', 22], ['Consulaire', 15]] },
    phone: 'receipt', app: ['Services', 'Démarches et paiements'], tab: 1,
    note: ['ok', 'Reçu disponible', 'Frais de dossier payés · 5 000 FCFA'],
    badge: ['Service public en ligne', 'Reçu numérique vérifiable'],
  },
];
const START = 1; // premier affichage : Fintech & paiements

/* ---------- outils ---------- */

// Courbe lissée (Catmull-Rom) à partir de valeurs entre 0 et 1
function curve(vals, w, h, pad = 6) {
  const pts = vals.map((v, i) => [(i * w) / (vals.length - 1), h - pad - (h - 2 * pad) * v]);
  const r = (n) => Math.round(n * 10) / 10;
  let d = `M${r(pts[0][0])} ${r(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${r(p1[0] + (p2[0] - p0[0]) / 6)} ${r(p1[1] + (p2[1] - p0[1]) / 6)} ${r(p2[0] - (p3[0] - p1[0]) / 6)} ${r(p2[1] - (p3[1] - p1[1]) / 6)} ${r(p2[0])} ${r(p2[1])}`;
  }
  return d;
}

const NF = {};
const fmt = (v, d = 0) => (NF[d] ??= new Intl.NumberFormat('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d })).format(v);

/** Compteur progressif : passe en douceur de la valeur précédente à la nouvelle. */
function Counter({ value, d = 0, suf = '', animate }) {
  const [v, setV] = useState(animate ? 0 : value);
  const cur = useRef(animate ? 0 : value);
  useEffect(() => {
    if (!animate) { cur.current = value; setV(value); return undefined; }
    const from = cur.current, t0 = performance.now();
    let id;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 1100), e = 1 - (1 - k) ** 3;
      cur.current = from + (value - from) * e;
      setV(cur.current);
      if (k < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [value, animate]);
  return <>{fmt(d ? v : Math.round(v), d)}{suf}</>;
}

/** Indicateur : le premier évolue en direct (petites hausses régulières). */
function Metric({ m, animate, running }) {
  const [bump, setBump] = useState(0);
  useEffect(() => {
    setBump(0);
    if (!running || !m.live) return undefined;
    const t = setInterval(() => setBump((b) => b + 1 + Math.floor(Math.random() * m.live)), 1800);
    return () => clearInterval(t);
  }, [m, running]);
  return (
    <div>
      <i><I>{P[m.i]}</I></i>
      <span>
        <small>{m.l}</small>
        <b><Counter value={m.v + bump} d={m.d} suf={m.suf} animate={animate} /></b>
        {m.bar ? <u><s style={{ width: `${Math.min(100, m.v)}%` }} /></u> : <em>{m.delta}</em>}
      </span>
    </div>
  );
}

function Donut({ seg }) {
  let acc = 0;
  return (
    <svg className="cx-donut" viewBox="0 0 42 42">
      {seg.map(([n, v], k) => {
        const el = <circle key={k} cx="21" cy="21" r="15.9" fill="none" stroke={SPLIT_COLORS[k]} strokeWidth="6" pathLength="100"
          style={{ strokeDasharray: `${v - 1.2} ${100 - v + 1.2}`, strokeDashoffset: 25 - acc }} />;
        acc += v;
        return el;
      })}
    </svg>
  );
}

/* ---------- écrans du téléphone ---------- */

const Row = ({ i, t, s, e, c }) => (
  <p><i><I>{P[i]}</I></i><span><b>{t}</b><small>{s}</small></span>{e && <em className={c}>{e}</em>}</p>
);

function PhoneScreen({ id }) {
  switch (id) {
    case 'wallet':
      return (
        <>
          <div className="cx-bal"><small>Solde disponible <I>{P.eye}</I></small><b>245 000 <em>FCFA</em></b></div>
          <div className="cx-acts">
            {[['right', 'Envoyer'], ['left', 'Recevoir'], ['qr', 'Payer QR'], ['plus', 'Recharger']].map(([k, l]) => (
              <span key={l}><i><I>{P[k]}</I></i>{l}</span>
            ))}
          </div>
          <div className="cx-ops">
            <div className="cx-ops-h"><b>Opérations récentes</b><small>Voir tout</small></div>
            <Row i="plus" t="Mobile Money" s="Aujourd’hui, 14:20" e="+25 000 FCFA" c="in" />
            <Row i="qr" t="Paiement QR" s="Hier, 11:05" e="−8 500 FCFA" />
            <Row i="file" t="Facture" s="Avant-hier, 18:30" e="−12 000 FCFA" />
          </div>
        </>
      );
    case 'requests':
      return (
        <>
          <div className="cx-bal"><small>Dossiers en cours <I>{P.file}</I></small><b>3 <em>démarches</em></b></div>
          <div className="cx-steps">
            {['Dépôt', 'Contrôle', 'Validation', 'Délivrance'].map((s, k) => (
              <span key={s} className={k < 3 ? 'done' : undefined}><i>{k < 3 ? <I>{P.check}</I> : k + 1}</i>{s}</span>
            ))}
          </div>
          <div className="cx-ops">
            <div className="cx-ops-h"><b>Suivi des dossiers</b><small>Tout voir</small></div>
            <Row i="file" t="Acte de naissance" s="Réf. AN-4821" e="Délivré" c="in" />
            <Row i="bank" t="Passeport" s="Réf. PS-1093" e="En cours" c="wait" />
            <Row i="user" t="Casier judiciaire" s="Réf. CJ-7754" e="Déposé" c="new" />
          </div>
        </>
      );
    case 'insights':
      return (
        <>
          <div className="cx-bal"><small>Dépenses du mois <I>{P.chart}</I></small><b>86 400 <em>FCFA</em></b></div>
          <div className="cx-ops cx-spend">
            <div className="cx-ops-h"><b>Répartition</b><small>Ce mois</small></div>
            {[['Transport', 34], ['Alimentation', 28], ['Factures', 22], ['Loisirs', 16]].map(([l, v], k) => (
              <div key={l} className="cx-sbar"><span>{l}</span><u><s style={{ width: `${v * 2.4}%`, background: SPLIT_COLORS[k] }} /></u><b>{v} %</b></div>
            ))}
          </div>
          <div className="cx-tip"><i><I>{P.chip}</I></i><span><b>Conseil de l’assistant</b>Regroupez vos factures en un seul paiement mensuel.</span></div>
        </>
      );
    case 'transfer':
      return (
        <>
          <div className="cx-bal"><small>Transfert instantané <I>{P.bolt}</I></small><b>50 000 <em>FCFA</em></b><small className="cx-to">Vers Awa K. · Mobile Money</small></div>
          <div className="cx-ops cx-line">
            <div className="cx-ops-h"><b>Suivi en temps réel</b><small>0,8 s</small></div>
            <Row i="right" t="Ordre initié" s="14:20:01" />
            <Row i="shield" t="Contrôles validés" s="Anti-fraude · KYC" />
            <Row i="ok" t="Fonds crédités" s="Confirmé en 0,8 seconde" e="Réussi" c="in" />
          </div>
          <span className="cx-btn">Terminé</span>
        </>
      );
    case 'secure':
      return (
        <>
          <div className="cx-bal"><small>Validation sécurisée <I>{P.lock}</I></small><b className="sm">Confirmer le paiement</b></div>
          <div className="cx-fp"><i><I>{P.finger}</I></i><small>Touchez le capteur</small></div>
          <div className="cx-otp">
            <small>Code à usage unique</small>
            <span>{['4', '8', '2', '', '', ''].map((c, k) => <i key={k} className={c ? 'on' : undefined}>{c || '•'}</i>)}</span>
          </div>
          <p className="cx-safe"><I>{P.ok}</I>Appareil reconnu · session chiffrée</p>
        </>
      );
    case 'receipt':
      return (
        <>
          <div className="cx-bal"><small>Reçu de paiement <I>{P.ok}</I></small><b>5 000 <em>FCFA · Payé</em></b></div>
          <div className="cx-ops cx-rcpt">
            <div className="cx-ops-h"><b>Frais de dossier</b><small>Service public</small></div>
            {[['Service', 'Carte d’identité'], ['Référence', 'RC-48219'], ['Date', 'Aujourd’hui, 10:42'], ['Moyen', 'Mobile Money']].map(([k, v]) => (
              <p key={k}><small>{k}</small><b>{v}</b></p>
            ))}
          </div>
          <p className="cx-safe"><I>{P.qr}</I>Reçu vérifiable par QR code</p>
        </>
      );
    default:
      return null;
  }
}

/* ---------- composition ---------- */

export default function HeroVisual() {
  const reduce = prefersReducedMotion();
  const [idx, setIdx] = useState(START);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef(null);

  // Pause quand le visuel sort de l'écran ou que l'onglet est masqué.
  useEffect(() => {
    let inView = true;
    const update = () => setVisible(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; update(); });
    io.observe(ref.current);
    document.addEventListener('visibilitychange', update);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);

  const running = !reduce && visible && !hover;

  // Changement de module toutes les 5 secondes (aucun défilement si moins d'animations demandé).
  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => setIdx((i) => (i + 1) % MODULES.length), DELAY);
    return () => clearTimeout(t);
  }, [idx, running]);

  const m = MODULES[idx];
  const lineA = curve(m.chart.a, 300, 120), lineB = curve(m.chart.b, 300, 120);

  return (
    <div className="hero-visual" ref={ref} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      aria-label="Démonstration animée : console de pilotage SDS et application portefeuille. Données de démonstration.">
      <div className={'cx-stage' + (running ? '' : ' paused')} aria-hidden="true" style={{ '--mc': m.color }}>
        <div className="cx-glow" /><div className="cx-floor" />

        {/* console de pilotage */}
        <div className="cx-screen">
          <header className="cx-top">
            <span className="cx-logo">SDS</span>
            <span className="cx-brand"><b>Console SDS</b><small>Plateforme de pilotage unifiée</small></span>
            <span className="cx-tools">
              <i><I>{P.search}</I></i>
              <i className="dot" key={'bell' + idx}><I>{P.bell}</I></i>
              <span className="cx-admin"><i><I>{P.user}</I></i>Admin SDS</span>
            </span>
            {!reduce && <span className="cx-prog" key={'p' + idx} style={{ animationDuration: `${DELAY}ms` }} />}
          </header>
          <div className="cx-body">
            <nav className="cx-nav">
              {NAV.map(([k, l], n) => <span key={l} className={n === m.nav ? 'on' : undefined}><I>{P[k]}</I>{l}</span>)}
            </nav>
            <main className="cx-main">
              <div className="cx-head">
                <div className="cx-fade" key={'h' + idx}><strong>{m.title}</strong><small>Module actif · données de démonstration</small></div>
                <span className="cx-live"><i />En service</span>
              </div>
              <div className="cx-domains">
                {m.tiles.map(([t, s, ic], k) => (
                  <div className={'cx-dom cx-fade ' + TILE_COLORS[k]} key={idx + t} style={{ animationDelay: `${k * 70}ms` }}>
                    <span className="cx-ic"><I>{P[ic]}</I></span>
                    <b>{t}</b><small>{s}</small>
                    <svg className="cx-spark" viewBox="0 0 60 22" preserveAspectRatio="none"><path d={curve(SPARKS[(k + idx) % 4], 60, 22, 3)} /></svg>
                  </div>
                ))}
              </div>
              <div className="cx-metrics">
                {m.metrics.map((x, k) => <Metric key={k} m={x} animate={!reduce} running={running} />)}
              </div>
              <div className="cx-row">
                <div className="cx-card cx-area">
                  <div className="cx-ct"><b>{m.chart.t}</b><span><i className="b" />{m.chart.lg[0]}<i className="g" />{m.chart.lg[1]}</span></div>
                  <div className="cx-plotwrap">
                    <div className="cx-y">{m.chart.y.map((y) => <span key={y}>{y}</span>)}</div>
                    <svg className="cx-plot" key={'c' + idx} viewBox="0 0 300 120" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="cxB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A9BE8" stopOpacity=".4" /><stop offset="1" stopColor="#4A9BE8" stopOpacity="0" /></linearGradient>
                        <linearGradient id="cxG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0A53A" stopOpacity=".28" /><stop offset="1" stopColor="#F0A53A" stopOpacity="0" /></linearGradient>
                      </defs>
                      {[0, 30, 60, 90, 119].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} className="cx-grid" />)}
                      <path d={lineA + ' V120 H0Z'} fill="url(#cxB)" />
                      <path d={lineB + ' V120 H0Z'} fill="url(#cxG)" />
                      <path d={lineA} className="cx-lb" />
                      <path d={lineB} className="cx-lg" />
                    </svg>
                  </div>
                  <div className="cx-x"><span>Jan</span><span>Fév</span><span>Mar</span><span>Avr</span><span>Mai</span><span>Juin</span><span>Juil</span></div>
                </div>
                <div className="cx-card cx-split">
                  <b>{m.split.t}</b>
                  <div className="cx-split-in">
                    <div className="cx-donut-w"><Donut seg={m.split.seg} /><span className="cx-fade" key={'d' + idx}><b>{m.split.c}</b><small>{m.split.u}</small></span></div>
                    <ul className="cx-fade" key={'l' + idx}>{m.split.seg.map(([n, v], k) => <li key={n}><i style={{ background: SPLIT_COLORS[k] }} />{n}<b>{v} %</b></li>)}</ul>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>

        {/* application portefeuille, synchronisée avec le module */}
        <div className="cx-phone">
          <div className="cx-island" />
          <div className="cx-app">
            <div className="cx-status"><span>9:41</span><span className="cx-sig"><i /><i /><i /><b /></span></div>
            <div className="cx-app-head">
              <span className="cx-logo sm">SDS</span>
              <span className="cx-fade" key={'a' + idx}><b>{m.app[0]}</b><small>{m.app[1]}</small></span>
              <em className="cx-demo">Démo</em>
            </div>
            <div className="cx-scr" key={'s' + idx}><PhoneScreen id={m.phone} /></div>
            <nav className="cx-tabs">
              {[['home', 'Accueil'], ['grid', 'Services'], ['card', 'Cartes'], ['user', 'Profil']].map(([k, l], n) => (
                <span key={l} className={n === m.tab ? 'on' : undefined}><I>{P[k]}</I>{l}</span>
              ))}
            </nav>
            {!reduce && (
              <div className="cx-note" key={'n' + idx}>
                <i><I>{P[m.note[0]]}</I></i><span><b>{m.note[1]}</b><small>{m.note[2]}</small></span><time>maintenant</time>
              </div>
            )}
          </div>
        </div>

        {/* étiquette synchronisée */}
        <div className="cx-badge">
          <span className="cx-shield"><I>{P.shield}{P.check}</I></span>
          <span className="cx-fade" key={'b' + idx}><b>{m.badge[0]}</b><small>{m.badge[1]}</small></span>
        </div>
      </div>
    </div>
  );
}
