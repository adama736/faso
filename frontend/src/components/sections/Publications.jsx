import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';

const formatDay = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

/** Actualités publiées depuis l'espace d'administration. La section n'apparaît que s'il y en a. */
export default function Publications() {
  const publications = useContent('publications');
  if (!publications.length) return null;

  return (
    <section id="publications">
      <div className="wrap">
        <Heading eyebrow="Publications" title="Actualités de SDS" />
        <div className="pubs">
          {publications.map((p) => (
            <article className="card pub" key={p.id}>
              {p.image_url && <img src={p.image_url} alt="" loading="lazy" />}
              <time className="tag" dateTime={p.published_on}>{formatDay(p.published_on)}</time>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              {p.link_url && (
                <div><a className="btn small ghost" href={p.link_url} target="_blank" rel="noopener noreferrer">Lire la suite ↗</a></div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
