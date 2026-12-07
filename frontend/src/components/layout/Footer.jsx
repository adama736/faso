import { OFFICES, telLink } from '../../config/site';
import { prefersReducedMotion } from '../../hooks/usePageEffects';
import Flag from '../common/Flag';
import Logo from '../common/Logo';
import '../../styles/footer.css';

const COUNTRY = { Ouagadougou: 'Burkina Faso', Bamako: 'Mali' };

// Pages dédiées (routes #/…), affichées par main.jsx
export const LEGAL_LINKS = [
  { href: '#/mentions-legales', label: 'Mentions légales' },
  { href: '#/confidentialite', label: 'Confidentialité' },
  { href: '#/accessibilite', label: 'Accessibilité' },
];

const COLUMNS = [
  { title: 'Entreprise', links: [
    { href: '#apropos', label: 'À propos' },
    { href: '#approche', label: 'Notre approche' },
    { href: '#divisions', label: 'Nos divisions' },
    { href: '#portfolio', label: 'International' },
  ] },
  { title: 'Expertises', links: [
    { href: '#technologies', label: 'Technologies' },
    { href: '#divisions', label: 'FinTech' },
    { href: '#expertises', label: 'Cybersécurité' },
    { href: '#vitrine', label: 'Nos réalisations' },
    { href: '#applications', label: 'Nos références' },
  ] },
  { title: 'Assistance', links: [
    { href: '#faq', label: 'Questions fréquentes' },
    { chat: true, label: 'Poser une question' },
    { href: '#contact', label: 'Contact' },
    { href: '#f', label: 'Demander un rendez-vous' },
  ] },
];

const toTop = () => scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });

export default function Footer({ onOpenChat }) {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div className="ft-brand">
            <a className="ft-logo" href="#top" aria-label="Sahel Digital Système, haut de page">
              <Logo size={48} />
              <span>Sahel Digital Système</span>
            </a>
            <p>Transformation digitale, ingénierie informatique et technologies financières pour les institutions et les entreprises.</p>
          </div>

          {COLUMNS.map((c) => (
            <nav className="ft-col" key={c.title} aria-label={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.chat
                      ? (onOpenChat
                        ? <button type="button" className="ft-link" onClick={onOpenChat}>{l.label}</button>
                        : <a className="ft-link" href="#contact">{l.label}</a>)
                      : <a className="ft-link" href={l.href}>{l.label}</a>}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="ft-col ft-offices">
            <h2>Nos bureaux</h2>
            {OFFICES.map((o) => (
              <div className="ft-office" key={o.city}>
                <p className="ft-city">
                  <Flag country={COUNTRY[o.city]} className="ft-flag" />
                  <span>{o.city}<span className="sr-comma">, </span><small>{COUNTRY[o.city]}</small></span>
                </p>
                <ul>
                  {o.phones.map((p) => (
                    <li key={p}><a className="ft-link ft-tel" href={telLink(p)} aria-label={`Appeler le ${p}`}>{p}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="ft-bottom">
          <p>© {new Date().getFullYear()} Sahel Digital Système. Tous droits réservés.</p>
          <ul className="ft-legal" aria-label="Informations légales">
            {LEGAL_LINKS.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
          {/* accès discret à l'espace d'administration, protégé par le jeton ADMIN_TOKEN */}
          <a href="#/admin" className="ft-admin" rel="nofollow">Administration</a>
          <button type="button" className="ft-top" onClick={toTop}>
            Haut de page
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
