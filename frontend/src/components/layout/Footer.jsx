import { OFFICES, telLink } from '../../config/site';
import Logo from '../common/Logo';

export default function Footer({ onOpenChat }) {
  return (
    <footer>
      <div className="wrap">
        <div style={{ maxWidth: 340 }}>
          <div className="flogo"><Logo size={52} /><h4>Sahel Digital Système</h4></div>
          Transformation digitale, ingénierie informatique et technologies financières pour les institutions et les entreprises.
        </div>
        <div>
          <h4>Navigation</h4>
          <a href="#expertises">Expertises</a><a href="#vitrine">Réalisations</a><a href="#applications">Références</a><a href="#divisions">Nos divisions</a><a href="#approche">Notre approche</a>
          <a href="#portfolio">International</a><a href="#equipe">Direction</a><a href="#faq">Questions fréquentes</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onOpenChat(); }}>Poser une question à l’assistant</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          {OFFICES.map((o, i) => (
            <div key={o.city}>
              <h4 style={i ? { marginTop: '1rem' } : undefined}>{o.city}</h4>
              {o.phones.map((p, j) => (
                <span key={p}>{j > 0 && <br />}<a className="tel" href={telLink(p)}>{p}</a></span>
              ))}
            </div>
          ))}
        </div>
        <div style={{ width: '100%', opacity: 0.7, paddingRight: '4.2rem' }}>
          © {new Date().getFullYear()} Sahel Digital Système. Tous droits réservés.{' '}
          <a href="#top" style={{ display: 'inline-block', marginLeft: '.8rem' }}>Haut de page ↑</a>
          {/* accès discret à l'espace d'administration, protégé par le jeton ADMIN_TOKEN */}
          <a href="#/admin" className="admin-link" rel="nofollow">Administration</a>
        </div>
      </div>
    </footer>
  );
}
