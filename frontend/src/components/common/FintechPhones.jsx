import Logo from './Logo';
import '../../styles/fintech-phones.css';

/*
 * Aperçu illustratif de l'application SDS FinTech : deux écrans (paiement marchand, vérification KYC).
 * Tout est dessiné en HTML/SVG (net à toutes les tailles). Données fictives, destinées à la démonstration.
 */

const I = ({ children, className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const ICON = {
  back: <path d="M15 5l-7 7 7 7" />,
  bell: <><path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 004 0" /></>,
  user: <><circle cx="12" cy="9" r="3.2" /><path d="M5.5 19c1.2-3 3.6-4.5 6.5-4.5s5.3 1.5 6.5 4.5" /></>,
  scan: <><path d="M4 8V5.5A1.5 1.5 0 015.5 4H8M16 4h2.5A1.5 1.5 0 0120 5.5V8M20 16v2.5a1.5 1.5 0 01-1.5 1.5H16M8 20H5.5A1.5 1.5 0 014 18.5V16" /><path d="M8 12h8" /></>,
  qr: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><path d="M14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2" /></>,
  grid: <><circle cx="6" cy="6" r="1.2" /><circle cx="12" cy="6" r="1.2" /><circle cx="18" cy="6" r="1.2" /><circle cx="6" cy="12" r="1.2" /><circle cx="12" cy="12" r="1.2" /><circle cx="18" cy="12" r="1.2" /><circle cx="6" cy="18" r="1.2" /><circle cx="12" cy="18" r="1.2" /><circle cx="18" cy="18" r="1.2" /></>,
  store: <><path d="M4 9.5 5.5 4h13L20 9.5" /><path d="M4 9.5a2.7 2.7 0 005.3 0 2.7 2.7 0 005.4 0 2.7 2.7 0 005.3 0" /><path d="M5.5 11.5V20h13v-8.5M10 20v-4.5h4V20" /></>,
  chev: <path d="M9 5l7 7-7 7" />,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></>,
  chart: <><path d="M4 20h16" /><rect x="6" y="11" width="3" height="6" rx=".6" /><rect x="11" y="7" width="3" height="10" rx=".6" /><path d="M16 13.5 19 10.5" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  card: <><rect x="3" y="5.5" width="18" height="13" rx="2" /><circle cx="8.5" cy="11" r="1.8" /><path d="M6 15.5c.5-1.2 1.4-1.8 2.5-1.8s2 .6 2.5 1.8M14 10h4M14 13h3" /></>,
  pin: <><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
  face: <><path d="M4 8V5.5A1.5 1.5 0 015.5 4H8M16 4h2.5A1.5 1.5 0 0120 5.5V8M20 16v2.5a1.5 1.5 0 01-1.5 1.5H16M8 20H5.5A1.5 1.5 0 014 18.5V16" /><circle cx="12" cy="10.5" r="2.6" /><path d="M8 17c.8-1.8 2.2-2.6 4-2.6s3.2.8 4 2.6" /></>,
  shield: <><path d="M12 3 19 6v5.5c0 4.3-3 7.5-7 9-4-1.5-7-4.7-7-9V6z" /><path d="m9.2 12 2 2 3.6-4" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 018 0v2.5" /><circle cx="12" cy="15.3" r="1.3" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

// QR Code décoratif (non scannable) : trois repères d'angle et modules pseudo-aléatoires
const QN = 25;
function finder(x, y) {
  return [
    <rect key={`a${x}${y}`} x={x} y={y} width="7" height="7" rx="1.2" fill="#0B1B33" />,
    <rect key={`b${x}${y}`} x={x + 1} y={y + 1} width="5" height="5" rx=".8" fill="#fff" />,
    <rect key={`c${x}${y}`} x={x + 2} y={y + 2} width="3" height="3" rx=".5" fill="#0B1B33" />,
  ];
}
const inFinder = (x, y) => (x < 8 && y < 8) || (x >= QN - 8 && y < 8) || (x < 8 && y >= QN - 8);
const inCenter = (x, y) => x >= 9 && x <= 15 && y >= 9 && y <= 15;
const MODULES = [];
for (let y = 0; y < QN; y += 1) {
  for (let x = 0; x < QN; x += 1) {
    if (inFinder(x, y) || inCenter(x, y)) continue;
    if (((x * 73 + y * 151 + x * y * 7) % 11) < 5) MODULES.push([x, y]);
  }
}
function QrCode() {
  return (
    <svg className="fx-qr" viewBox={`-1 -1 ${QN + 2} ${QN + 2}`} aria-hidden="true">
      <rect x="-1" y="-1" width={QN + 2} height={QN + 2} rx="2" fill="#fff" />
      {MODULES.map(([x, y]) => <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width=".84" height=".84" rx=".2" fill="#0B1B33" />)}
      {finder(0, 0)}{finder(QN - 7, 0)}{finder(0, QN - 7)}
      <circle cx={QN / 2} cy={QN / 2} r="3.4" fill="#0B1B33" stroke="#F0A53A" strokeWidth=".45" />
      <text x={QN / 2} y={QN / 2 + 0.9} textAnchor="middle" fontSize="2.4" fontWeight="800" fill="#fff"
        fontFamily="Bricolage Grotesque,Segoe UI,Arial,sans-serif">SDS</text>
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="fx-status" aria-hidden="true">
      <span>10:24</span>
      <span className="fx-sig">
        <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx=".6" /><rect x="5" y="5.5" width="3" height="6.5" rx=".6" /><rect x="10" y="3" width="3" height="9" rx=".6" /><rect x="15" y="0" width="3" height="12" rx=".6" /></svg>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M2.5 9a14 14 0 0119 0M6 12.6a9 9 0 0112 0M9.4 16.2a4 4 0 015.2 0" /><circle cx="12" cy="19.5" r="1" fill="currentColor" /></svg>
        <i className="fx-bat"><b /></i>
      </span>
    </div>
  );
}

function AppBar() {
  return (
    <div className="fx-bar">
      <I className="fx-i">{ICON.back}</I>
      <span className="fx-brand"><Logo size={22} /><b>SDS</b>&nbsp;FinTech</span>
      <span className="fx-bell"><I className="fx-i">{ICON.bell}</I><i /></span>
      <span className="fx-avatar"><I className="fx-i">{ICON.user}</I></span>
    </div>
  );
}

function Phone({ children, className = '' }) {
  return (
    <div className={'fx-phone ' + className}>
      <span className="fx-btn l1" /><span className="fx-btn l2" /><span className="fx-btn r1" />
      <div className="fx-screen">
        <span className="fx-island" />
        <StatusBar />
        <AppBar />
        {children}
        <span className="fx-home" />
      </div>
    </div>
  );
}

function MerchantScreen() {
  return (
    <Phone className="p1">
      <div className="fx-title">
        <span className="fx-tic"><I>{ICON.scan}</I></span>
        <div><h5>Paiement marchand</h5><p>Encaissez rapidement et en toute sécurité.</p></div>
      </div>
      <div className="fx-seg">
        <span className="on"><I>{ICON.qr}</I>QR Code</span>
        <span><I>{ICON.grid}</I>Code de paiement</span>
      </div>
      <div className="fx-scan">
        <span className="fx-corner tl" /><span className="fx-corner tr" /><span className="fx-corner bl" /><span className="fx-corner br" />
        <QrCode />
        <span className="fx-beam" />
      </div>
      <p className="fx-hint">Faites scanner ce QR Code par votre client.</p>
      <div className="fx-merchant">
        <span className="fx-sq"><I>{ICON.store}</I></span>
        <div><b>Boutique démo</b><small>ID marchand : DEMO-0000</small></div>
        <I className="fx-i">{ICON.chev}</I>
      </div>
      <div className="fx-tiles">
        <span><I>{ICON.clock}</I>Historique</span>
        <span><I>{ICON.chart}</I>Mes ventes</span>
        <span><I>{ICON.gear}</I>Paramètres</span>
      </div>
    </Phone>
  );
}

function KycScreen() {
  const docs = [
    ['card', 'Pièce d’identité', 'CNI, passeport ou titre de séjour', true],
    ['pin', 'Justificatif de domicile', 'Facture, quittance, relevé bancaire…', false],
    ['face', 'Vérification biométrique', 'Contrôle de vivacité (selfie)', false],
  ];
  return (
    <Phone className="p2">
      <div className="fx-title">
        <span className="fx-tic round"><I>{ICON.back}</I></span>
        <div><h5>Vérification KYC</h5><p>Vérifiez l’identité de vos clients en quelques étapes.</p></div>
      </div>
      <ol className="fx-steps">
        <li className="done"><span><I>{ICON.check}</I></span>Identité</li>
        <li className="cur"><span>2</span>Justificatifs</li>
        <li><span>3</span>Validation</li>
      </ol>
      <ul className="fx-docs">
        {docs.map(([icon, title, sub, ok]) => (
          <li key={title}>
            <span className="fx-dic"><I>{ICON[icon]}</I></span>
            <div><b>{title}</b><small>{sub}</small></div>
            {ok ? <span className="fx-ok"><I>{ICON.check}</I></span> : <I className="fx-i dark">{ICON.chev}</I>}
          </li>
        ))}
      </ul>
      <div className="fx-sec">
        <div>
          <b><I className="fx-gold">{ICON.shield}</I>Sécurité et conformité</b>
          <small>Données chiffrées et contrôles KYC et AML/CFT intégrés au parcours.</small>
        </div>
        <span className="fx-lock"><I>{ICON.lock}</I></span>
      </div>
      <span className="fx-cta">Continuer <I>{ICON.arrow}</I></span>
    </Phone>
  );
}

export default function FintechPhones() {
  return (
    <div className="fx" role="img"
      aria-label="Illustration de l’application SDS FinTech : écran de paiement marchand par QR Code et écran de vérification d’identité KYC en trois étapes. Données fictives.">
      <div className="fx-pair" aria-hidden="true">
        <MerchantScreen />
        <KycScreen />
      </div>
    </div>
  );
}
