import { STATS } from '../../content/static';
import Logo from '../common/Logo';
import '../../styles/figures.css';

// Pictogrammes des domaines de SDS, placés autour du logo (décoratifs)
const NODES = [
  { x: 92, y: 92, title: 'Cloud', d: 'M-9 4h17a6 6 0 0 0-1-12 8 8 0 0 0-15 2 5 5 0 0 0-1 10z' },
  { x: 428, y: 96, title: 'Sécurité', d: 'M0-11 9-7v6c0 6-4 10-9 12-5-2-9-6-9-12v-6z M-4 0l3 3 5-6' },
  { x: 96, y: 330, title: 'Paiement', d: 'M-11-7h22v14h-22z M-11-2h22 M-7 4h5' },
  { x: 424, y: 326, title: 'Serveurs', d: 'M-10-10h20v8h-20z M-10 2h20v8h-20z M-6-6v0 M-6 6v0' },
];

function BrandVisual() {
  return (
    <figure className="ab-visual" aria-hidden="true">
      <svg viewBox="0 0 520 420" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="ab-grid" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M26 0H0V26" fill="none" stroke="#9FB0C6" strokeOpacity=".09" strokeWidth="1" />
          </pattern>
          <radialGradient id="ab-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#F0A53A" stopOpacity=".16" />
            <stop offset="1" stopColor="#F0A53A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="520" height="420" fill="url(#ab-grid)" />
        <circle cx="260" cy="210" r="190" fill="url(#ab-glow)" />

        {/* anneaux : infrastructures et réseau */}
        <g fill="none" stroke="#C9D5E6">
          <circle cx="260" cy="210" r="96" strokeOpacity=".22" />
          <circle cx="260" cy="210" r="140" strokeOpacity=".12" strokeDasharray="2 6" />
          <circle className="ab-orbit" cx="260" cy="210" r="182" strokeOpacity=".08" />
        </g>
        <circle className="ab-arc" cx="260" cy="210" r="96" fill="none" stroke="#F0A53A" strokeWidth="1.6"
          strokeDasharray="60 543" strokeLinecap="round" />

        {/* liaisons vers les domaines */}
        <g stroke="#C9D5E6" strokeOpacity=".28" strokeWidth="1" fill="none">
          {NODES.map((n) => <path key={n.title} className="ab-link" d={`M260 210L${n.x} ${n.y}`} strokeDasharray="3 5" />)}
          <path d="M92 92H190 M428 96V160 M96 330H180 M424 326V270" strokeOpacity=".14" />
        </g>

        {/* petits nœuds du réseau */}
        <g fill="#C9D5E6" fillOpacity=".45">
          {[[190, 92], [428, 160], [180, 330], [424, 270], [36, 210], [484, 210], [260, 22], [260, 398]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" />
          ))}
        </g>

        {NODES.map((n) => (
          <g key={n.title} transform={`translate(${n.x} ${n.y})`}>
            <circle r="25" fill="#0E2442" stroke="#C9D5E6" strokeOpacity=".22" />
            <path d={n.d} fill="none" stroke="#F0A53A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </svg>
      <div className="ab-logo"><Logo size={132} /></div>
      <figcaption className="ab-cap">Sahel Digital Système</figcaption>
    </figure>
  );
}

export default function About() {
  return (
    <>
      <section id="apropos" className="ab" aria-labelledby="ab-title">
        <div className="wrap ab-in">
          <div className="ab-copy rv">
            <span className="eyebrow">À propos de SDS</span>
            <h2 id="ab-title">Un partenaire technologique au service de la transformation numérique.</h2>
            <p>
              Sahel Digital Système est une entreprise spécialisée dans les technologies numériques et les solutions
              financières. Nous accompagnons les administrations, les institutions financières et les entreprises dans
              la conception, l’intégration et l’exploitation de systèmes numériques innovants, sécurisés et évolutifs.
            </p>
            <a className="btn ab-btn" href="#presentation">Découvrir SDS <span aria-hidden="true">→</span></a>
          </div>
          <BrandVisual />
        </div>
        <div className="wrap ab-sep" aria-hidden="true"><span /></div>
      </section>

      <section id="presentation" className="figs" aria-labelledby="figs-title">
        <div className="wrap">
          <div className="figs-copy rv">
            <div className="eyebrow">SDS en chiffres</div>
            <h2 id="figs-title">SDS, une expertise au service de la transformation numérique</h2>
            <p>De la stratégie à l’exploitation, Sahel Digital Système mobilise des compétences technologiques et financières pour accompagner les administrations, les institutions et les entreprises dans leurs projets de transformation numérique.</p>
          </div>
          {/* compteurs : [data-n] est animé à l'apparition par usePageEffects (désactivé si moins d'animations) */}
          <dl className="figs-grid">
            {STATS.map((s, i) => (
              <div className="fig rv" key={s.label} style={{ transitionDelay: `${i * 90}ms` }}>
                <dt>{s.label}<small>{s.detail}</small></dt>
                <dd className="fig-n"><span data-n={s.n}>{s.n}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
