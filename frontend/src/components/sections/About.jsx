import { STATS } from '../../content/static';
import '../../styles/figures.css';

export default function About() {
  return (
    <>
      <section id="apropos" className="about-band">
        <div className="about-building" aria-hidden="true">
          <svg viewBox="0 0 760 420" role="img" aria-label="Illustration architecturale d’un bâtiment institutionnel">
            <defs>
              <linearGradient id="bldg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#5ca5d8" /><stop offset="1" stopColor="#082746" /></linearGradient>
              <linearGradient id="glass" x1="0" x2="1"><stop offset="0" stopColor="#d9edff" stopOpacity=".8" /><stop offset="1" stopColor="#3b78a8" stopOpacity=".5" /></linearGradient>
            </defs>
            <path d="M0 130 300 18 760 100 760 420 0 420Z" fill="url(#bldg)" />
            <path d="M0 130 300 18 300 420 0 420Z" fill="#0a3157" />
            <path d="M300 18 760 100 760 420 300 420Z" fill="url(#bldg)" />
            <g stroke="#b7d8f0" strokeOpacity=".65" strokeWidth="5" fill="url(#glass)">
              <path d="M28 153 270 70 270 135 28 216Z M28 238 270 158 270 224 28 304Z M28 325 270 247 270 313 28 392Z" />
              <path d="M335 75 720 143 720 207 335 143Z M335 166 720 232 720 296 335 232Z M335 257 720 321 720 385 335 321Z" />
            </g>
            <path d="M300 18V420" stroke="#F0A53A" strokeWidth="9" /><path d="M0 130 300 18 760 100" fill="none" stroke="#d7e9f8" strokeWidth="7" />
            <g transform="translate(390 180)">
              <ellipse cx="120" cy="50" rx="115" ry="52" fill="#061a30" opacity=".55" />
              <circle cx="120" cy="50" r="47" fill="#0B1B33" stroke="#F0A53A" strokeWidth="5" />
              <text x="120" y="60" textAnchor="middle" fill="#fff" fontSize="36" fontWeight="800" fontFamily="Arial">SDS</text>
              <path d="M83 77Q120 97 157 77" fill="none" stroke="#F0A53A" strokeWidth="5" />
            </g>
          </svg>
        </div>
        <div className="about-copy">
          <span className="eyebrow">À propos de SDS</span>
          <h2>Un partenaire technologique engagé dans la transformation du Sahel.</h2>
          <p>Sahel Digital Système (SDS) est une entreprise technologique et financière engagée dans la transformation digitale du Sahel. Nous accompagnons les États, les institutions financières et les entreprises dans la conception, le déploiement et l’exploitation de solutions innovantes, fiables et inclusives.</p>
          <a className="btn ghost" href="#presentation">En savoir plus <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section id="presentation" className="figs" aria-labelledby="figs-title">
        <div className="wrap figs-in">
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
