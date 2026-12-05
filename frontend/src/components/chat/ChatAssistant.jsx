import { useEffect, useRef, useState } from 'react';
import { waLink } from '../../config/site';
import { CHAT_SUGGESTIONS } from '../../content/static';
import { api } from '../../services/api';

const GREETING = 'Bonjour, je suis l’assistant de SDS. Posez-moi une question sur nos services, nos projets ou la façon de nous contacter.';
const OFFLINE = 'L’assistant est momentanément indisponible. L’équipe vous répond directement : WhatsApp ou téléphone au +226 70 26 46 70.';

export default function ChatAssistant({ open, onOpenChange }) {
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const toggleRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    else if (wasOpen.current) toggleRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages]);

  const ask = async (question) => {
    const q = question.trim();
    if (busy || !q) return;
    setBusy(true);
    setMessages((m) => [...m, { from: 'me', text: q }, { from: 'bot', text: '…' }]);
    let reply;
    try {
      reply = (await api.chat(q)).reply;
    } catch {
      reply = OFFLINE;
    }
    setMessages((m) => [...m.slice(0, -1), { from: 'bot', text: reply }]);
    setBusy(false);
  };

  return (
    <>
      <div className="fabs" hidden={open}>
        <a className="wa-fab" href={waLink('Bonjour SDS, je vous contacte depuis votre site.')} target="_blank"
          rel="noopener noreferrer" aria-label="Écrire à SDS sur WhatsApp" title="WhatsApp">
          <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" fill="currentColor">
            <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.2 1.3 3.4 2.3 3.6 5.7 5c2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.3z" />
          </svg>
        </a>
        <button ref={toggleRef} className="btn help small" aria-expanded={open} aria-controls="cp"
          onClick={() => onOpenChange(true)}>💬 Poser une question</button>
      </div>
      <div className={'cp' + (open ? ' open' : '')} id="cp" role="dialog" aria-label="Assistant SDS"
        onKeyDown={(e) => { if (e.key === 'Escape') onOpenChange(false); }}>
        <div className="ch">
          <i aria-hidden="true" />
          <div><b>Assistant SDS</b><small>Posez vos questions sur nos services</small></div>
          <button aria-label="Fermer l’assistant" onClick={() => onOpenChange(false)}>✕</button>
        </div>
        <div className="cm" ref={logRef} role="log" aria-live="polite">
          {messages.map((m, i) => <div key={i} className={'mg ' + m.from}>{m.text}</div>)}
        </div>
        <div className="cs">
          {CHAT_SUGGESTIONS.map((s) => <button type="button" key={s} onClick={() => ask(s)}>{s}</button>)}
        </div>
        <form className="cf" onSubmit={(e) => { e.preventDefault(); ask(input); setInput(''); }}>
          <input ref={inputRef} aria-label="Votre question" placeholder="Votre question…" maxLength={300} autoComplete="off"
            value={input} onChange={(e) => setInput(e.target.value)} />
          <button className="btn small" type="submit">Envoyer</button>
        </form>
        <div className="cn">
          Assistant automatique : vérifiez les informations importantes auprès de l’équipe.{' '}
          <a href={waLink('Bonjour SDS, j’ai une question.')}>Écrire à l’équipe sur WhatsApp</a>
        </div>
      </div>
    </>
  );
}
