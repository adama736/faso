import { PARTNERS } from '../../content/static';
import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';

function OrgNode({ m, top = false }) {
  return (
    <div className={'org-node' + (top ? ' top' : '')} role="listitem">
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
        <div className="org" role="list" aria-label="Organigramme de la direction">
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
        <h3 style={{ fontFamily: 'var(--font-d)', marginTop: '2.5rem' }}>Partenaires institutionnels</h3>
        <p className="sub" style={{ marginBottom: 0 }}>Nous collaborons avec les banques, établissements de paiement, opérateurs Mobile Money, agrégateurs, fournisseurs cloud, institutions publiques et investisseurs.</p>
        <div className="partners">{PARTNERS.map((p) => <span key={p}>{p}</span>)}</div>
      </div>
    </section>
  );
}
