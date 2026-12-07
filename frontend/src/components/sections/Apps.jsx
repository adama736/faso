import Flag from '../common/Flag';
import Heading from '../common/Heading';

// Pictogrammes blancs (trait), dessinés sur une grille de 24 × 24
const ICONS = {
  truck: <><path d="M3 7h11v9H3z" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></>,
  bag: <><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  wallet: <><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10h18" /><path d="M15.5 14.5h2.5" /></>,
  cart: <><path d="M3 4h2.5l2.2 10.5h10.6L20.5 8H6.6" /><circle cx="9.5" cy="18.5" r="1.6" /><circle cx="16.5" cy="18.5" r="1.6" /></>,
  building: <><path d="M3 20h18" /><path d="M4 10h16L12 4z" /><path d="M7 10v8M12 10v8M17 10v8" /></>,
  id: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><circle cx="9" cy="11" r="2.2" /><path d="M5.8 16.2a3.4 3.4 0 0 1 6.4 0" /><path d="M14.5 10h4M14.5 13.5h3" /></>,
  monitor: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M9 20h6M12 16v4" /></>,
  store: <><path d="M4 9l1.5-5h13L20 9" /><path d="M4 9h16a2.7 2.7 0 0 1-5.3 0 2.7 2.7 0 0 1-5.4 0A2.7 2.7 0 0 1 4 9z" /><path d="M5.5 12v8h13v-8" /><path d="M10 20v-4.5h4V20" /></>,
};

// Couleurs nationales (pictogramme sans logo) ; le drapeau officiel est trouvé d'après le nom du pays.
const COUNTRIES = [
  { name: 'Burkina Faso', colors: ['#EF2B2D', '#009E49'], apps: [
    { name: 'Ministère de la Guerre et de la Défense patriotique', icon: 'monitor', tag: 'Prestation réalisée',
      text: 'Fourniture d’équipements informatiques (IT).' },
  ] },
  { name: 'Côte d’Ivoire', colors: ['#F77F00', '#009E60'], apps: [
    { name: 'Dabaly Express', icon: 'truck', tag: 'Livraison', logo: '/images/apps/dabaly-express.png',
      text: 'Plateforme de livraison et de services express en Côte d’Ivoire.' },
    { name: 'Ivoire Boutik', icon: 'bag', tag: 'E-commerce', logo: '/images/apps/ivoire-boutik.png',
      text: 'Marketplace dédiée aux produits ivoiriens et africains.' },
  ] },
  { name: 'Cap-Vert', colors: ['#003893', '#CF2027'], apps: [
    { name: 'KrioluPay', icon: 'wallet', tag: 'Fintech', logo: '/images/apps/kriolupay.png',
      text: 'Paiement digital, transfert d’argent et paiement de services.' },
    { name: 'IlhaMarket', icon: 'cart', tag: 'E-commerce', logo: '/images/apps/ilhamarket.png',
      text: 'Commerce en ligne et services digitaux pour entreprises et particuliers.' },
  ] },
  { name: 'Guinée-Bissau', colors: ['#CE1126', '#009E49'], apps: [
    { name: 'e-Admin GB', icon: 'building', tag: 'Services publics', logo: '/images/apps/e-admin-gb.png',
      text: 'Digitalisation des services administratifs publics.' },
    { name: 'IdentiGB', icon: 'id', tag: 'Identité numérique', logo: '/images/apps/identigb.png',
      text: 'Identification numérique et gestion de l’identité citoyenne.' },
    { name: 'BissauMarket', icon: 'store', tag: 'E-commerce', logo: '/images/apps/bissaumarket.png',
      text: 'Commerce en ligne et mise en relation des entreprises locales.' },
  ] },
];

// Pour mettre le vrai logo d'une application : déposer l'image dans
// public/images/apps/ et renseigner « logo » (ex. logo: '/images/apps/kriolupay.png').
// Sans logo, un pictogramme aux couleurs du pays est affiché.
export const REFERENCE_COUNT = COUNTRIES.reduce((n, c) => n + c.apps.length, 0);

const APPS = COUNTRIES.flatMap((c) => c.apps.map((a) => ({ ...a, country: c.name, colors: c.colors })));

function AppLogo({ icon, colors, logo, name }) {
  if (logo) return <img className="app-logo img" src={logo} alt={`Logo ${name}`} loading="lazy" />;
  return (
    <svg className="app-logo" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`g-${colors.join('-').replace(/#/g, '')}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={colors[0]} /><stop offset="1" stopColor={colors[1]} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#g-${colors.join('-').replace(/#/g, '')})`} />
      <g transform="translate(14 14) scale(1.5)" fill="none" stroke="#fff" strokeWidth="1.6"
        strokeLinecap="round" strokeLinejoin="round">{ICONS[icon]}</g>
    </svg>
  );
}

/** Applications développées par SDS, regroupées par pays. */
export default function Apps() {
  return (
    <section id="applications">
      <div className="wrap">
        <Heading eyebrow="Références" title="Ils nous font confiance"
          sub="Institutions et applications pour lesquelles SDS a réalisé des prestations, pays par pays." />
        <div className="pmarq amarq">
          <div className="pmarq-track">
            {[0, 1].map((copy) => (
              <ul className="pmarq-list" key={copy} aria-hidden={copy === 1 || undefined}>
                {APPS.map((a) => (
                  <li className="app-card" key={a.name} style={{ '--c1': a.colors[0], '--c2': a.colors[1] }}>
                    <div className="app-top">
                      <AppLogo icon={a.icon} colors={a.colors} logo={a.logo} name={a.name} />
                      {a.tag && <span className="app-tag">{a.tag}</span>}
                    </div>
                    <b>{a.name}</b>
                    <span className="app-text">{a.text}</span>
                    <span className="app-where"><Flag country={a.country} />{a.country}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
