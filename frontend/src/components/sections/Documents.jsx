import { waLink } from '../../config/site';
import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';

export default function Documents() {
  const docs = useContent('documents');

  return (
    <section id="documents">
      <div className="wrap">
        <Heading eyebrow="Documents" title="Documents sur demande" />
        <div className="mini">
          {docs.map((d) => (
            <div className="card" key={d.id}>
              <h3>{d.title}</h3>
              <div><a className="btn small" href={waLink(`Bonjour SDS, je souhaite recevoir : ${d.title}.`)}>Demander</a></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
