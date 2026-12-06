import { waLink } from '../../config/site';
import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';

// Icône et description selon le type de document (les titres viennent de l'API)
const DOC_INFO = [
  { match: /présentation/i, icon: '▣', text: 'Qui est SDS : métiers, divisions, équipe et implantations.' },
  { match: /portfolio/i, icon: '◧', text: 'Nos projets de digitalisation, présentés domaine par domaine.' },
  { match: /référence/i, icon: '✓', text: 'Références et attestations, communiquées avec l’accord des clients.' },
  { match: /immatriculation/i, icon: '§', text: 'Informations légales et administratives de la société.' },
];
const infoFor = (title) => DOC_INFO.find((d) => d.match.test(title)) || { icon: '▤', text: '' };

export default function Documents() {
  const docs = useContent('documents');

  return (
    <section id="documents">
      <div className="wrap">
        <Heading eyebrow="Documents" title="Documents sur demande"
          sub="Recevez nos documents directement sur WhatsApp : choisissez celui qui vous intéresse, nous vous l’envoyons." />
        <div className="docs">
          {docs.map((d) => {
            const info = infoFor(d.title);
            return (
              <article className="doc" key={d.id}>
                <i aria-hidden="true">{info.icon}</i>
                <h3>{d.title}</h3>
                {info.text && <p>{info.text}</p>}
                <a className="doc-cta" href={waLink(`Bonjour SDS, je souhaite recevoir : ${d.title}.`)}
                  aria-label={`Demander le document : ${d.title}`}>Demander <span aria-hidden="true">→</span></a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
