import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';

export default function Faq() {
  const faq = useContent('faq');

  return (
    <section id="faq" className="alt">
      <div className="wrap" style={{ maxWidth: 820 }}>
        <Heading eyebrow="FAQ" title="Questions fréquentes" />
        {faq.map((f) => (
          <details key={f.id}><summary>{f.question}</summary><p>{f.answer}</p></details>
        ))}
      </div>
    </section>
  );
}
