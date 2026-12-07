import { countryCode } from '../../utils/countries';

/**
 * Drapeau officiel d'un pays (SVG, bibliothèque flag-icons), à partir de son nom
 * (« Guinée-Bissau », « Cote d'Ivoire »…) ou de son code ISO (« gw »).
 * Pays inconnu : rien n'est affiché plutôt qu'un drapeau approximatif.
 * Décoratif par défaut, car le nom du pays est écrit juste à côté.
 */
export default function Flag({ country, code, label = false, className = '' }) {
  const iso = code?.toLowerCase() || countryCode(country);
  if (!iso) return null;
  return (
    <img
      className={'flag ' + className}
      src={`/flags/${iso}.svg`}
      width="24" height="18"
      loading="lazy" decoding="async"
      alt={label ? `Drapeau : ${country || iso.toUpperCase()}` : ''}
      aria-hidden={label ? undefined : 'true'}
    />
  );
}
