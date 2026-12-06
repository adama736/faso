import { TECH_GROUPS } from '../../content/static';
import Heading from '../common/Heading';

// Pictogrammes au trait, grille 24 × 24
const ICONS = {
  cloud: <><path d="M7 18a4.5 4.5 0 01-.6-9A6 6 0 0118 10a4 4 0 01-1 8z" /><path d="M9 14h6" /></>,
  code: <><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /></>,
  data: <><ellipse cx="12" cy="6" rx="7" ry="2.8" /><path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" /><path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" /></>,
  finance: <><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10h18" /><path d="M7 15h4" /></>,
  shield: <><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>,
  devops: <><path d="M4 12a8 8 0 0113.7-5.6L20 9" /><path d="M20 4v5h-5" /><path d="M20 12a8 8 0 01-13.7 5.6L4 15" /><path d="M4 20v-5h5" /></>,
};

export default function Technologies() {
  return (
    <section id="technologies" className="tech-dark">
      <div className="wrap">
        <Heading eyebrow="Technologies & expertises" title="Des technologies éprouvées pour bâtir des infrastructures numériques durables"
          sub="Nous sélectionnons, intégrons et maîtrisons des technologies éprouvées pour concevoir des plateformes sécurisées, évolutives et interopérables." />
        <div className="tgrid">
          {TECH_GROUPS.map((g, i) => (
            <article className="tg rv" key={g.title} style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
              <span className="tg-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="tg-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{ICONS[g.icon]}</svg>
              </span>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
              <ul className="tg-tags">{g.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
