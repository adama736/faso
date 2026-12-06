import { PARTNER_GROUPS } from '../../content/static';

// Tous les partenaires à la suite, chacun avec l'icône et le nom de sa famille
const PARTNERS = PARTNER_GROUPS.flatMap((g) => g.items.map((name) => ({ name, icon: g.icon, family: g.title })));
import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';

// « Chief Technology Officer (CTO) » → intitulé + sigle affiché à part
const splitRole = (role) => {
  const m = role.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return m ? { title: m[1], code: m[2] } : { title: role, code: null };
};

function OrgNode({ m, level = 'kid' }) {
  const { title, code } = splitRole(m.role);
  return (
    <div className={'org-node ' + level}>
      <div className="org-ph">
        <img src={m.avatar_url} width="360" height="360" alt={`Portrait de ${m.full_name}, ${m.role}`} loading="lazy" />
        {code && <em className="org-code">{code}</em>}
      </div>
      <b>{m.full_name}</b>
      <span className="org-role">{title}</span>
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
        <div className="org-head">
          <h3>Direction</h3>
          <p>Organigramme de l’équipe dirigeante</p>
        </div>
        {/* organigramme : 1er = Directeur Exécutif, 2e = Directeur Général, les suivants lui sont rattachés */}
        <div className="org">
          {team[0] && <OrgNode m={team[0]} level="top" />}
          {team[1] && <>
            <span className="org-link" aria-hidden="true" />
            <OrgNode m={team[1]} level="lead" />
          </>}
          {team.length > 2 && <>
            <span className="org-link" aria-hidden="true" />
            <div className={'org-kids' + (team.length - 2 > 5 ? ' group' : '')}>
              {team.slice(2).map((m) => <OrgNode m={m} key={m.id} />)}
            </div>
          </>}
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
