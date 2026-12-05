import { PARTNERS } from '../../content/static';
import { useApi } from '../../hooks/useApi';
import { api } from '../../services/api';
import ApiStatus from '../common/ApiStatus';
import Heading from '../common/Heading';

export default function Team() {
  const { data: team, loading, error } = useApi(api.team);

  return (
    <section id="equipe" className="alt">
      <div className="wrap">
        <Heading eyebrow="Équipe" title="20 ingénieurs, 20 spécialités"
          sub="Une équipe pluridisciplinaire pour concevoir des plateformes nationales, des solutions FinTech, des applications mobiles et des infrastructures numériques pour les administrations et les entreprises." />
        <h3 style={{ fontFamily: 'var(--font-d)' }}>Direction</h3>
        <ApiStatus loading={loading} error={error} />
        <div className="people">
          {(team || []).map((m) => (
            <div className="person" key={m.id}>
              <div className="av ph">
                <img src={m.avatar_url} width="360" height="360" alt={`Portrait de ${m.full_name}, ${m.role}`} loading="lazy" />
              </div>
              <div><b>{m.full_name}</b><span>{m.role}</span></div>
            </div>
          ))}
        </div>
        <h3 style={{ fontFamily: 'var(--font-d)', marginTop: '2.5rem' }}>Partenaires institutionnels</h3>
        <p className="sub" style={{ marginBottom: 0 }}>Nous collaborons avec les banques, établissements de paiement, opérateurs Mobile Money, agrégateurs, fournisseurs cloud, institutions publiques et investisseurs.</p>
        <div className="partners">{PARTNERS.map((p) => <span key={p}>{p}</span>)}</div>
      </div>
    </section>
  );
}
