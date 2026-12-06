import { OFFICES, telLink, waLink } from '../config/site';
import Logo from './common/Logo';
import '../styles/maintenance.css';

export const DEFAULT_MAINTENANCE_MESSAGE =
  'Notre site est en cours de mise à jour pour vous offrir un meilleur service. Il sera de nouveau disponible très prochainement.';

// Page affichée à la place du site quand le mode maintenance est actif.
export default function MaintenancePage({ message, preview = false }) {
  return (
    <main className="mnt">
      {preview && (
        <p className="mnt-preview">
          Aperçu de la page de maintenance · <a href="#/admin">Retour à l’administration</a>
        </p>
      )}
      <div className="mnt-card">
        <Logo size={72} />
        <p className="mnt-brand">Sahel Digital Système</p>
        <span className="mnt-ic" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.7 6.3a4 4 0 00-5.4 5.1L3.6 17.1a1.9 1.9 0 002.7 2.7l5.7-5.7a4 4 0 005.1-5.4l-2.5 2.5-2.4-.5-.5-2.4z" />
          </svg>
        </span>
        <h1>Site en maintenance</h1>
        <p className="mnt-msg">{message || DEFAULT_MAINTENANCE_MESSAGE}</p>
        <p className="mnt-sub">Pour toute demande urgente, notre équipe reste joignable :</p>
        <div className="mnt-actions">
          <a className="btn" href={waLink('Bonjour SDS, je souhaite vous contacter.')} target="_blank" rel="noopener noreferrer">
            Écrire sur WhatsApp
          </a>
        </div>
        <ul className="mnt-offices">
          {OFFICES.map((o) => (
            <li key={o.city}>
              <b>{o.city}</b>
              {o.phones.map((p) => <a key={p} href={telLink(p)}>{p}</a>)}
            </li>
          ))}
        </ul>
        <p className="mnt-thanks">Merci de votre patience.</p>
      </div>
    </main>
  );
}
