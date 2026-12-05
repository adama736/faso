import { useApi } from '../../hooks/useApi';
import { api } from '../../services/api';
import ApiStatus from '../common/ApiStatus';
import Heading from '../common/Heading';

export default function Faq() {
  const { data: faq, loading, error } = useApi(api.faq);

  return (
    <section id="faq" className="alt">
      <div className="wrap" style={{ maxWidth: 820 }}>
        <Heading eyebrow="FAQ" title="Questions fréquentes" />
        <ApiStatus loading={loading} error={error} />
        {(faq || []).map((f) => (
          <details key={f.id}><summary>{f.question}</summary><p>{f.answer}</p></details>
        ))}
      </div>
    </section>
  );
}
