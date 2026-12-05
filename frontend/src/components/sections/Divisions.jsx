import { useRef, useState } from 'react';
import { useApi } from '../../hooks/useApi';
import { api } from '../../services/api';
import ApiStatus from '../common/ApiStatus';
import Heading from '../common/Heading';

export default function Divisions() {
  const { data: divisions, loading, error } = useApi(api.divisions);
  const [current, setCurrent] = useState(0);
  const tabRefs = useRef([]);

  const onKeyDown = (e, i) => {
    const n = divisions.length;
    const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setCurrent(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="divisions">
      <div className="wrap">
        <Heading eyebrow="Domaines d’expertise" title="Deux divisions complémentaires"
          sub="Pour couvrir l’ingénierie informatique et les technologies financières." />
        <ApiStatus loading={loading} error={error} />
        {divisions && (
          <>
            <div className="tabs" role="tablist" aria-label="Divisions">
              {divisions.map((d, i) => (
                <button key={d.id} ref={(el) => { tabRefs.current[i] = el; }} className="tab" role="tab"
                  id={`t${i}`} aria-selected={i === current} aria-controls={`p${i}`} tabIndex={i === current ? 0 : -1}
                  onClick={() => setCurrent(i)} onKeyDown={(e) => onKeyDown(e, i)}>{d.name}</button>
              ))}
            </div>
            {divisions.map((d, i) => (
              <div key={d.id} role="tabpanel" id={`p${i}`} aria-labelledby={`t${i}`} hidden={i !== current}>
                <ul className="svc">{d.services.map((s) => <li key={s}>{s}</li>)}</ul>
                {d.regulatory_note && <p className="reg">{d.regulatory_note}</p>}
              </div>
            ))}
          </>
        )}
      </div>
    </section>
  );
}
