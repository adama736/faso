import { useState } from 'react';
import { OFFICES, telLink, waLink } from '../../config/site';
import { api } from '../../services/api';
import CopyButton from '../common/CopyButton';

const TYPES = ['Rendez-vous', 'Informatique', 'FinTech', 'Partenariat', 'Devis'];
const EMPTY = {
  full_name: '', organization: '', email: '', phone: '', request_type: TYPES[0], preferred_at: '', message: '',
};

const formatWhen = (value) =>
  value ? new Date(value).toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' }) : '';

// Valeur minimale du sélecteur de date : maintenant, à la minute (heure locale)
const nowLocal = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | limited | missing | error

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const whatsappText = [
    `Bonjour SDS, je m’appelle ${form.full_name || '…'}${form.organization ? ` (${form.organization})` : ''}.`,
    `Objet : ${form.request_type}.`,
    form.preferred_at && `Date souhaitée : ${formatWhen(form.preferred_at)}.`,
    form.message,
  ].filter(Boolean).join(' ');

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email.trim() && !form.phone.trim()) {
      setStatus('missing');
      return;
    }
    setStatus('sending');
    try {
      await api.sendContact({ ...form, preferred_at: form.preferred_at || null });
      setStatus('sent');
      setForm(EMPTY);
    } catch (err) {
      setStatus(err.status === 429 ? 'limited' : 'error');
    }
  };

  return (
    <form id="f" aria-labelledby="fh" onSubmit={submit}>
      <h3 id="fh" style={{ fontFamily: 'var(--font-d)', margin: 0 }}>Prendre rendez-vous</h3>
      <label htmlFor="fn">Nom complet<input id="fn" autoComplete="name" required minLength={2} maxLength={120} value={form.full_name} onChange={set('full_name')} /></label>
      <label htmlFor="fo">Organisation<input id="fo" autoComplete="organization" maxLength={160} value={form.organization} onChange={set('organization')} /></label>
      <div className="form-row">
        <label htmlFor="fe">E-mail<input id="fe" type="email" autoComplete="email" maxLength={254} value={form.email} onChange={set('email')} /></label>
        <label htmlFor="fp">Téléphone<input id="fp" type="tel" autoComplete="tel" maxLength={40} pattern="\+?[0-9 ().\-]{6,30}" value={form.phone} onChange={set('phone')} /></label>
      </div>
      <small className="form-hint">E-mail ou téléphone : au moins l’un des deux, pour vous recontacter.</small>
      <div className="form-row">
        <label htmlFor="ft">Objet de la demande
          <select id="ft" value={form.request_type} onChange={set('request_type')}>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label htmlFor="fd">Date et heure souhaitées<input id="fd" type="datetime-local" min={nowLocal()} value={form.preferred_at} onChange={set('preferred_at')} /></label>
      </div>
      <label htmlFor="fm2">Votre besoin<textarea id="fm2" rows={4} required minLength={5} maxLength={3000} value={form.message} onChange={set('message')} /></label>
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Envoi…' : 'Envoyer ma demande'}
      </button>
      <a className="btn ghost" style={{ color: 'var(--ink)' }} href={waLink(whatsappText)}>Préparer le message WhatsApp</a>
      <p className={'form-status ' + (['limited', 'missing'].includes(status) ? 'error' : status)} role="status">
        {status === 'missing' && 'Indiquez un e-mail ou un téléphone pour que l’équipe puisse vous recontacter.'}
        {status === 'limited' &&'Trop de demandes envoyées en peu de temps. Réessayez dans quelques minutes ou écrivez-nous sur WhatsApp.'}
        {status === 'sent' && 'Merci, votre demande a bien été envoyée. L’équipe vous répond sous 24 h ouvrées.'}
        {status === 'error' && 'L’envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp.'}
      </p>
      <small>Votre demande est enregistrée par SDS uniquement pour vous recontacter.</small>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <div className="cta-band"><div className="wrap">
        <div><h2>Un projet numérique ou financier ?</h2><p>Parlons de votre besoin : notre équipe d’ingénieurs vous répond sous 24 h ouvrées.</p></div>
        <a className="btn" href={waLink('Bonjour SDS, j’ai un projet à discuter.')}>Discuter de mon projet →</a>
      </div></div>

      <section id="contact" className="contact">
        <div className="wrap two">
          <div>
            <div className="eyebrow">Contact</div>
            <h2>Un projet de digitalisation ? Construisons-le ensemble.</h2>
            <p className="sub">Administrations, banques, entreprises : présentez-nous votre besoin, nos équipes de Ouagadougou et Bamako vous répondent.</p>
            <div className="offices">
              {OFFICES.map((o) => (
                <div className="office" key={o.city}>
                  <h3>{o.city}</h3>
                  {o.phones.map((p) => (
                    <div className="num" key={p}><code><a href={telLink(p)}>{p}</a></code><CopyButton value={p} /></div>
                  ))}
                </div>
              ))}
            </div>
            <div className="cta">
              <a className="btn" href={waLink('Bonjour SDS, je souhaite prendre rendez-vous.')}>Écrire sur WhatsApp</a>
              <a className="btn ghost" href="#vitrine">Voir nos projets</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
