import { useState } from 'react';
import { OFFICES, telLink, waLink } from '../../config/site';
import { api } from '../../services/api';
import CopyButton from '../common/CopyButton';

const TYPES = ['Informatique', 'FinTech', 'Partenariat', 'Devis'];
const EMPTY = { full_name: '', organization: '', request_type: TYPES[0], message: '' };

function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | limited | error

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const whatsappText =
    `Bonjour SDS, je m’appelle ${form.full_name || '…'} (${form.organization || 'organisation'}). ` +
    `Type de demande : ${form.request_type}. ${form.message}`;

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await api.sendContact({ ...form, organization: form.organization || null });
      setStatus('sent');
      setForm(EMPTY);
    } catch (err) {
      setStatus(err.status === 429 ? 'limited' : 'error');
    }
  };

  return (
    <form id="f" aria-labelledby="fh" onSubmit={submit}>
      <h3 id="fh" style={{ fontFamily: 'var(--font-d)', margin: 0 }}>Envoyer une demande</h3>
      <label htmlFor="fn">Nom complet<input id="fn" autoComplete="name" required minLength={2} maxLength={120} value={form.full_name} onChange={set('full_name')} /></label>
      <label htmlFor="fo">Organisation<input id="fo" autoComplete="organization" maxLength={160} value={form.organization} onChange={set('organization')} /></label>
      <label htmlFor="ft">Type de demande
        <select id="ft" value={form.request_type} onChange={set('request_type')}>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label htmlFor="fm2">Objet de votre demande<textarea id="fm2" rows={4} required minLength={5} maxLength={3000} value={form.message} onChange={set('message')} /></label>
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Envoi…' : 'Envoyer la demande'}
      </button>
      <a className="btn ghost" style={{ color: 'var(--ink)' }} href={waLink(whatsappText)}>Préparer le message WhatsApp</a>
      <p className={'form-status ' + (status === 'limited' ? 'error' : status)} role="status">
        {status === 'limited' && 'Trop de demandes envoyées en peu de temps. Réessayez dans quelques minutes ou écrivez-nous sur WhatsApp.'}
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
