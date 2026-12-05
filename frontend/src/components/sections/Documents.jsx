import { waLink } from '../../config/site';
import { useApi } from '../../hooks/useApi';
import { api } from '../../services/api';
import ApiStatus from '../common/ApiStatus';
import Heading from '../common/Heading';

export default function Documents() {
  const { data: docs, loading, error } = useApi(api.documents);

  return (
    <section id="documents">
      <div className="wrap">
        <Heading eyebrow="Documents" title="Documents sur demande" />
        <ApiStatus loading={loading} error={error} />
        <div className="mini">
          {(docs || []).map((d) => (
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
