import { TECH_GROUPS } from '../../content/static';
import Heading from '../common/Heading';

export default function Technologies() {
  return (
    <section id="technologies">
      <div className="wrap">
        <Heading eyebrow="Technologies" title="Une pile moderne, sécurisée et interopérable"
          sub="Des technologies éprouvées, choisies selon le besoin du client et les contraintes de sécurité." />
        <div className="tgrid">
          {TECH_GROUPS.map((g) => (
            <article className="tg rv" key={g.title}>
              <div className="tgh">
                <i aria-hidden="true">{g.icon}</i>
                <div><h3>{g.title}</h3><p>{g.text}</p></div>
              </div>
              <div className="tech">{g.items.map((t) => <span key={t}>{t}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
