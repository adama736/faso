import { PARTNER_GROUPS } from '../../content/static';

// Tous les partenaires à la suite, chacun avec l'icône et le nom de sa famille
const PARTNERS = PARTNER_GROUPS.flatMap((g) => g.items.map((name) => ({ name, icon: g.icon, family: g.title })));
import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';
import '../../styles/org.css';

// Carte d'un dirigeant : portrait circulaire, nom, fonction complète (pas de pastille sur la photo).
// Aucune biographie n'est publiée : la carte n'ouvre donc pas de fiche.
function Person({ m, level }) {
  return (
    <article className={'ox-card ' + level}>
      <img className="ox-ph" src={m.avatar_url} width="360" height="360" alt={`Portrait de ${m.full_name}`}
        loading="lazy" decoding="async" />
      <h4 className="ox-name">{m.full_name}</h4>
      <p className="ox-role">{m.role}</p>
    </article>
  );
}

function Level({ label, children, className = '' }) {
  return (
    <div className={'ox-level ' + className}>
      <p className="ox-label">{label}</p>
      {children}
    </div>
  );
}

export default function Team() {
  const team = useContent('team');

  return (
    <section id="equipe" className="alt">
      <div className="wrap">
        <Heading eyebrow="Équipe" title="20 ingénieurs, 20 spécialités"
          sub="Une équipe pluridisciplinaire pour concevoir des plateformes nationales, des solutions FinTech, des applications mobiles et des infrastructures numériques pour les administrations et les entreprises." />
        <div className="ox-head">
          <h3>Direction</h3>
          <p>Organigramme de l’équipe dirigeante</p>
        </div>
        {/* organigramme : 1er = Directeur Exécutif, 2e = Directeur Général, les suivants lui sont rattachés */}
        <div className="ox">
          {team[0] && (
            <Level label="Direction exécutive" className="l1"><Person m={team[0]} level="top" /></Level>
          )}
          {team[1] && (
            <Level label="Direction générale" className="l2"><Person m={team[1]} level="lead" /></Level>
          )}
          {team.length > 2 && (
            <Level label="Comité de direction" className="l3">
              <ul className="ox-kids" style={{ '--n': team.length - 2 }}>
                {team.slice(2).map((m) => <li key={m.id}><Person m={m} level="kid" /></li>)}
              </ul>
            </Level>
          )}
        </div>
        <div className="partners-head">
          <h3>Partenaires institutionnels</h3>
          <p>Un écosystème de partenaires pour relier vos services à la banque, au mobile et au cloud.</p>
        </div>
        {/* bandeau défilant : la liste est doublée pour une boucle sans à-coup ; la copie est ignorée des lecteurs d'écran */}
        <div className="pmarq">
          <div className="pmarq-track">
            {[0, 1].map((copy) => (
              <ul className="pmarq-list" key={copy} aria-hidden={copy === 1 || undefined}>
                {PARTNERS.map((p) => (
                  <li className="pcard" key={p.name}>
                    <i aria-hidden="true">{p.icon}</i>
                    <span><b>{p.name}</b><small>{p.family}</small></span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
