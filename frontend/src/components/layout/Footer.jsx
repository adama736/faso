import { OFFICES, telLink, waLink } from '../../config/site';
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
          <a href="#vitrine">Projets</a><a href="#divisions">Expertises</a><a href="#approche">Méthode</a>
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
        <div className="fwa">
          <a href={waLink('Bonjour SDS, je vous contacte depuis votre site.')} target="_blank" rel="noopener noreferrer"
            aria-label="Écrire à SDS sur WhatsApp">
            <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" fill="currentColor">
              <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.2 1.3 3.4 2.3 3.6 5.7 5c2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.3z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
