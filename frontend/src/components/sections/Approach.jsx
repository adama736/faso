import { PRINCIPLES, SECTORS, STEPS } from '../../content/static';
import Heading from '../common/Heading';

const Cards = ({ items }) => (
  <div className="mini">
    {items.map((c) => <div className="card" key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}
  </div>
);

export default function Approach() {
  return (
    <>
      <section id="approche" className="alt">
        <div className="wrap">
          <Heading eyebrow="Méthode" title="Du cadrage à l’exploitation" sub="Cinq étapes, validées avec l’institution à chaque passage." />
          <ol className="steps rv">
            {STEPS.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="solutions">
        <div className="wrap">
          <Heading eyebrow="Solutions" title="Des services adaptés à chaque secteur servi" />
          <Cards items={SECTORS} />
          <h2 style={{ marginTop: '3.5rem', fontSize: '1.5rem' }}>Cadre institutionnel</h2>
          <p className="sub">Quatre principes guident chaque projet, du cadrage à l’exploitation.</p>
          <Cards items={PRINCIPLES} />
          <div className="card rv" style={{ marginTop: '2rem' }}>
            <h3>Administrations publiques</h3>
            <p>SDS accompagne les ministères, collectivités et institutions publiques dans la modernisation de leurs systèmes d’information et de leurs services numériques. Chaque projet est cadré avec l’institution concernée, dans le respect de la réglementation et des procédures de commande publique applicables.</p>
          </div>
        </div>
      </section>
    </>
  );
}
