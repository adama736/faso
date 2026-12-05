import { PARTNER_GROUPS } from '../../content/static';
import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';

function OrgNode({ m, top = false }) {
  return (
    <div className={'org-node' + (top ? ' top' : '')}>
      <img src={m.avatar_url} width="360" height="360" alt={`Portrait de ${m.full_name}, ${m.role}`} loading="lazy" />
      <b>{m.full_name}</b>
      <span>{m.role}</span>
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
          {team[0] && <OrgNode m={team[0]} top />}
          {team[1] && <>
            <span className="org-link" aria-hidden="true" />
            <OrgNode m={team[1]} />
          </>}
          {team.length > 2 && <>
            <span className="org-link" aria-hidden="true" />
            <div className="org-kids">
              {team.slice(2).map((m) => <OrgNode m={m} key={m.id} />)}
            </div>
          </>}
        </div>
        <div className="partners-head">
          <h3>Partenaires institutionnels</h3>
          <p>Un écosystème de partenaires pour relier vos services à la banque, au mobile et au cloud.</p>
        </div>
        <div className="tgrid partners">
          {PARTNER_GROUPS.map((g) => (
            <article className="tg" key={g.title}>
              <div className="tgh">
                <i aria-hidden="true">{g.icon}</i>
                <div><h4>{g.title}</h4><p>{g.text}</p></div>
              </div>
              <div className="tech">{g.items.map((t) => <span key={t}>{t}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
