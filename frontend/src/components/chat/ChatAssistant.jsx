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
      <button ref={toggleRef} className="btn help small" aria-expanded={open} aria-controls="cp" hidden={open}
        onClick={() => onOpenChange(true)}>💬 Poser une question</button>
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
