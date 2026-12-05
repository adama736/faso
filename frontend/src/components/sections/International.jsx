import { useState } from 'react';
import { waLink } from '../../config/site';
import { useApi } from '../../hooks/useApi';
import { api } from '../../services/api';
import ApiStatus from '../common/ApiStatus';
import Heading from '../common/Heading';

export default function International() {
  const { data: countries, loading, error } = useApi(api.countries);
  const [selectedId, setSelectedId] = useState(null);
  const current = countries?.find((c) => c.id === selectedId) ?? countries?.[0];

  return (
    <section id="portfolio" className="alt">
      <div className="wrap two">
        <Heading eyebrow="International" title="Réalisations et positionnement à l’international"
          sub="Domaines sur lesquels SDS se positionne, pays par pays, pour les États et les institutions." />
        <div>
          <ApiStatus loading={loading} error={error} />
          {current && (
            <>
              <div className="chips" role="group" aria-label="Pays">
                {countries.map((c) => (
                  <button key={c.id} className="chip" aria-pressed={c.id === current.id} onClick={() => setSelectedId(c.id)}>{c.name}</button>
                ))}
              </div>
              <div className="card">
                <h3>{current.name}</h3>
                <p>{current.description}</p>
                <div>
                  <a className="btn small" href={waLink(`Bonjour SDS, je souhaite en savoir plus sur votre positionnement : ${current.name}.`)}>Demander le détail</a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
