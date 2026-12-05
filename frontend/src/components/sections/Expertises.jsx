import { BUILDS, EXPERTISES } from '../../content/static';
import Heading from '../common/Heading';

export default function Expertises() {
  return (
    <>
      <section className="builds" id="constructions">
        <div className="wrap">
          <Heading centered eyebrow="Notre savoir-faire" title="Ce que SDS construit" />
          <div className="build-grid">
            {BUILDS.map((b) => (
              <article className="build-card" key={b.title}>
                <span className={('build-icon ' + b.variant).trim()}>{b.icon}</span>
                <div><h3>{b.title}</h3><p>{b.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="expertise-showcase" id="expertises">
        <div className="wrap">
          <Heading centered eyebrow="Nos domaines d’intervention" title="Nos expertises"
            sub="Des solutions numériques et financières adaptées aux besoins du secteur public et privé." />
          <div className="expertise-grid">
            {EXPERTISES.map((e) => (
              <article className="expertise-card" key={e.title}><span>{e.icon}</span><h3>{e.title}</h3><p>{e.text}</p></article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
