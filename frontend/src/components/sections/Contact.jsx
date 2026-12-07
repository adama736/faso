import { useRef, useState } from 'react';
import { OFFICES, telLink, waLink } from '../../config/site';
import { api } from '../../services/api';
import CopyButton from '../common/CopyButton';
import Flag from '../common/Flag';
import '../../styles/contact.css';
import '../../styles/faq.css';

// Doit rester identique à la liste RequestType du serveur (schemas/contact.py)
const TYPES = [
  'Demande de partenariat', 'Projet de digitalisation', 'Développement d’une plateforme',
  'Solution FinTech', 'Infrastructure et Cloud', 'Cybersécurité', 'Intelligence artificielle',
  'Demande institutionnelle', 'Prise de rendez-vous', 'Autre demande',
];
const COUNTRY = { Ouagadougou: 'Burkina Faso', Bamako: 'Mali' };
const EMPTY = {
  full_name: '', organization: '', email: '', phone: '', request_type: '', preferred_at: '', message: '', website: '',
};
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const PHONE_RE = /^\+?[0-9 ().-]{6,30}$/;

const formatWhen = (value) =>
  value ? new Date(value).toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' }) : '';

// Valeur minimale du sélecteur de date : maintenant, à la minute (heure locale)
const nowLocal = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

function validate(f) {
  const e = {};
  if (f.full_name.trim().length < 2) e.full_name = 'Indiquez votre nom complet.';
  if (f.email.trim() && !EMAIL_RE.test(f.email.trim())) e.email = 'Cette adresse e-mail n’est pas valide.';
  if (f.phone.trim() && !PHONE_RE.test(f.phone.trim())) e.phone = 'Ce numéro n’est pas valide (chiffres, espaces et « + » uniquement).';
  if (!f.email.trim() && !f.phone.trim()) e.reach = 'Indiquez un e-mail ou un téléphone pour que nous puissions vous répondre.';
  if (!f.request_type) e.request_type = 'Choisissez l’objet de votre demande.';
  if (f.message.trim().length < 5) e.message = 'Décrivez votre projet en quelques mots.';
  return e;
}

const FAIL = {
  0: 'Le service d’envoi est momentanément indisponible : votre demande n’a pas été enregistrée. Contactez-nous sur WhatsApp ou par téléphone.',
  429: 'Trop de demandes envoyées en peu de temps : votre demande n’a pas été enregistrée. Réessayez dans quelques minutes.',
  422: 'Certaines informations n’ont pas été acceptées : votre demande n’a pas été enregistrée. Vérifiez le formulaire puis réessayez.',
};

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const PHONE_ICON = <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />;
const CHAT_ICON = <path d="M4 20l1.4-4A8 8 0 1 1 8.6 19z M9 10h6 M9 13.5h4" />;

function Field({ id, label, optional, error, hint, children }) {
  return (
    <div className={'ct-field' + (error ? ' invalid' : '')}>
      <label htmlFor={id}>{label}{optional && <span className="ct-opt"> (facultatif)</span>}</label>
      {children}
      {hint && !error && <small id={id + '-h'} className="ct-hint">{hint}</small>}
      {error && <small id={id + '-e'} className="ct-err">{error}</small>}
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [failCode, setFailCode] = useState(null);
  const startedAt = useRef(Date.now());
  const formRef = useRef(null);

  const set = (field) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    const clears = field === 'email' || field === 'phone' ? [field, 'reach'] : [field];
    if (clears.some((k) => errors[k])) {
      setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => !clears.includes(k))));
    }
  };

  const describedBy = (id, field, hint) =>
    errors[field] ? `${id}-e` : hint ? `${id}-h` : undefined;

  const whatsappText = [
    `Bonjour SDS, je m’appelle ${form.full_name.trim() || '…'}${form.organization.trim() ? ` (${form.organization.trim()})` : ''}.`,
    form.request_type && `Objet : ${form.request_type}.`,
    form.preferred_at && `Date souhaitée : ${formatWhen(form.preferred_at)}.`,
    form.message.trim(),
  ].filter(Boolean).join(' ');

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus('idle');
      const first = ['full_name', 'email', 'phone', 'request_type', 'message']
        .find((k) => found[k] || (k === 'email' && found.reach));
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      await api.sendContact({
        ...form,
        preferred_at: form.preferred_at || null,
        elapsed_ms: Date.now() - startedAt.current,
      });
      // confirmation uniquement après l'enregistrement effectif (réponse 201 du serveur)
      setStatus('sent');
      setForm(EMPTY);
    } catch (err) {
      setFailCode(err.status in FAIL ? err.status : 'other');
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="ct-form ct-done" role="status" tabIndex={-1} ref={(n) => n?.focus()}>
        <span className="ct-done-mark" aria-hidden="true">✓</span>
        <h3>Votre demande a bien été enregistrée.</h3>
        <p>Merci. Notre équipe l’étudie et vous recontactera par e-mail ou par téléphone.</p>
        <button type="button" className="ct-link" onClick={() => { startedAt.current = Date.now(); setStatus('idle'); }}>
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form id="f" ref={formRef} className="ct-form" aria-labelledby="fh" onSubmit={submit} noValidate>
      <div className="ct-form-head">
        <h3 id="fh">Présentez-nous votre projet</h3>
        <p>Les champs marqués d’un astérisque (*) sont obligatoires.</p>
      </div>

      <div className="ct-row">
        <Field id="fn" label="Nom complet *" error={errors.full_name}>
          <input id="fn" name="full_name" autoComplete="name" maxLength={120} value={form.full_name} onChange={set('full_name')}
            aria-invalid={!!errors.full_name} aria-describedby={describedBy('fn', 'full_name')} />
        </Field>
        <Field id="fo" label="Organisation" optional>
          <input id="fo" name="organization" autoComplete="organization" maxLength={160} value={form.organization} onChange={set('organization')} />
        </Field>
      </div>

      <fieldset className="ct-reach">
        <legend>Comment vous répondre ? *</legend>
        <div className="ct-row">
          <Field id="fe" label="E-mail" error={errors.email}>
            <input id="fe" name="email" type="email" autoComplete="email" maxLength={254} value={form.email} onChange={set('email')}
              aria-invalid={!!(errors.email || errors.reach)} aria-describedby={errors.reach ? 'reach-e' : describedBy('fe', 'email')} />
          </Field>
          <Field id="fp" label="Téléphone" error={errors.phone}>
            <input id="fp" name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+226 …" value={form.phone} onChange={set('phone')}
              aria-invalid={!!(errors.phone || errors.reach)} aria-describedby={errors.reach ? 'reach-e' : describedBy('fp', 'phone')} />
          </Field>
        </div>
        {errors.reach
          ? <small id="reach-e" className="ct-err">{errors.reach}</small>
          : <small className="ct-hint">Au moins l’un des deux.</small>}
      </fieldset>

      <div className="ct-row">
        <Field id="ft" label="Objet *" error={errors.request_type}>
          <select id="ft" name="request_type" value={form.request_type} onChange={set('request_type')}
            aria-invalid={!!errors.request_type} aria-describedby={describedBy('ft', 'request_type')}>
            <option value="" disabled>Choisissez un objet</option>
            {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field id="fd" label="Date souhaitée" optional>
          <input id="fd" name="preferred_at" type="datetime-local" min={nowLocal()} value={form.preferred_at} onChange={set('preferred_at')} />
        </Field>
      </div>

      <Field id="fm2" label="Description de votre projet *" error={errors.message}
        hint="Contexte, objectifs, délais envisagés : quelques lignes suffisent.">
        <textarea id="fm2" name="message" rows={5} maxLength={3000} value={form.message} onChange={set('message')}
          aria-invalid={!!errors.message} aria-describedby={describedBy('fm2', 'message', true)} />
      </Field>

      {/* Piège à robots : invisible pour les visiteurs, doit rester vide */}
      <div className="ct-hp" aria-hidden="true">
        <label htmlFor="fw">Site web</label>
        <input id="fw" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
      </div>

      <p className="ct-privacy">
        Les informations transmises servent uniquement à traiter votre demande.{' '}
        <a href="#/confidentialite">Politique de confidentialité</a>
      </p>

      <div className="ct-actions">
        <button className="btn ct-submit" type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'}>
          {status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'}
        </button>
        <a className="ct-wa" href={waLink(whatsappText)} target="_blank" rel="noopener noreferrer">
          <Icon d={CHAT_ICON} />Contacter SDS sur WhatsApp
        </a>
      </div>
      <small className="ct-hint ct-wa-note">
        Le bouton WhatsApp ouvre un message prérempli avec vos informations : c’est vous qui l’envoyez depuis WhatsApp.
      </small>

      <p className="ct-status" role="alert">
        {status === 'failed' && (FAIL[failCode] || 'L’envoi a échoué : votre demande n’a pas été enregistrée. Réessayez ou contactez-nous sur WhatsApp.')}
      </p>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      {/* bandeau final (styles dans faq.css, à la suite de la FAQ) */}
      <div className="fin"><div className="wrap">
        <div className="fin-box">
          <div>
            <h2>Un projet numérique ou financier ?</h2>
            <p>Présentez-nous vos objectifs. Notre équipe étudiera votre besoin et vous accompagnera dans la concrétisation de votre projet.</p>
          </div>
          <a className="fin-btn" href="#contact">Présenter mon projet <span aria-hidden="true">→</span></a>
        </div>
      </div></div>

      <section id="contact" className="contact">
        <div className="wrap">
          <header className="ct-head">
            <div className="eyebrow">Contact</div>
            <h2>Construisons ensemble vos projets numériques.</h2>
            <p className="sub">
              Vous représentez une administration, une institution financière ou une entreprise ? Présentez-nous votre projet.
              Nos équipes vous accompagnent de la conception à la mise en œuvre.
            </p>
          </header>

          <div className="ct-grid">
            <aside className="ct-info" aria-label="Nos bureaux">
              <h3 className="ct-kicker">Nos bureaux</h3>
              <ul className="ct-offices">
                {OFFICES.map((o) => (
                  <li className="ct-office" key={o.city}>
                    <div className="ct-office-head">
                      <Flag country={COUNTRY[o.city]} className="ct-flag" />
                      <div>
                        <strong>{o.city}</strong>
                        <span>{COUNTRY[o.city]}</span>
                      </div>
                    </div>
                    <ul className="ct-phones">
                      {o.phones.map((p) => (
                        <li key={p}>
                          <a href={telLink(p)} aria-label={`Appeler le ${p}`}><Icon d={PHONE_ICON} /><span>{p}</span></a>
                          <CopyButton value={p} />
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <p className="ct-aside-note">
                Vous préférez échanger directement ? Appelez l’un de nos bureaux ou écrivez-nous sur WhatsApp.
              </p>
            </aside>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
