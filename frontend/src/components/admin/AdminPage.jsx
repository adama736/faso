import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import Logo from '../common/Logo';

const STATUSES = [
  { value: 'nouveau', label: 'Nouveau' },
  { value: 'en_cours', label: 'En cours' },
  { value: 'traite', label: 'Traité' },
];
const TOKEN_KEY = 'sds-admin-token';

const formatDate = (iso) =>
  new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });

function readToken() {
  try { return sessionStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; }
}
function storeToken(token) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch { /* stockage indisponible : le jeton reste en mémoire */ }
}

function LoginForm({ onLogin, error }) {
  const [value, setValue] = useState('');
  return (
    <form className="adm-login card" onSubmit={(e) => { e.preventDefault(); onLogin(value.trim()); }}>
      <h1>Espace administration</h1>
      <p className="sub">Saisissez le jeton d’administration (variable <code>ADMIN_TOKEN</code> du serveur).</p>
      <label htmlFor="adm-token">Jeton
        <input id="adm-token" type="password" autoComplete="current-password" required
          value={value} onChange={(e) => setValue(e.target.value)} />
      </label>
      {error && <p className="form-status error" role="alert">{error}</p>}
      <button className="btn" type="submit">Se connecter</button>
      <a href="#">← Retour au site</a>
    </form>
  );
}

function RequestCard({ req, onChangeStatus, saving }) {
  return (
    <article className={'adm-req card st-' + req.status}>
      <header>
        <div>
          <b>{req.full_name}</b>
          {req.organization && <span> · {req.organization}</span>}
        </div>
        <span className="tag">{req.request_type}</span>
      </header>
      <ul className="adm-meta">
        {req.email && <li>✉ <a href={`mailto:${req.email}`}>{req.email}</a></li>}
        {req.phone && <li>☎ <a href={`tel:${req.phone.replace(/\s/g, '')}`}>{req.phone}</a></li>}
        {req.preferred_at && <li>📅 Souhaité : <b>{formatDate(req.preferred_at)}</b></li>}
      </ul>
      <p className="adm-msg">{req.message}</p>
      <footer>
        <time dateTime={req.created_at}>{formatDate(req.created_at)}</time>
        <label>
          <span className="sr">Statut de la demande {req.id}</span>
          <select value={req.status} disabled={saving} onChange={(e) => onChangeStatus(req.id, e.target.value)}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
      </footer>
    </article>
  );
}

export default function AdminPage() {
  const [token, setToken] = useState(readToken);
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState('');
  const [state, setState] = useState('idle'); // idle | loading | error
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState(null);

  const logout = useCallback((message = '') => {
    storeToken('');
    setToken('');
    setRequests([]);
    setError(message);
  }, []);

  const handleError = useCallback((e) => {
    if (e.status === 401) logout('Jeton invalide.');
    else if (e.status === 503) logout('L’administration est désactivée sur le serveur (ADMIN_TOKEN non défini).');
    else { setState('error'); setError(e.message); }
  }, [logout]);

  const load = useCallback(async () => {
    if (!token) return;
    setState('loading');
    try {
      setRequests(await api.admin.contacts(token));
      setState('idle');
      setError('');
    } catch (e) {
      handleError(e);
    }
  }, [token, handleError]);

  useEffect(() => { load(); }, [load]);

  const login = (value) => { storeToken(value); setError(''); setToken(value); };

  const changeStatus = async (id, status) => {
    setSavingId(id);
    try {
      const updated = await api.admin.setStatus(token, id, status);
      setRequests((list) => list.map((r) => (r.id === id ? updated : r)));
    } catch (e) {
      handleError(e);
    } finally {
      setSavingId(null);
    }
  };

  const counts = Object.fromEntries(STATUSES.map((s) => [s.value, requests.filter((r) => r.status === s.value).length]));
  const visible = filter ? requests.filter((r) => r.status === filter) : requests;

  return (
    <div className="adm">
      <header className="adm-bar">
        <div className="wrap">
          <a href="#" className="adm-brand" aria-label="Retour au site"><Logo /></a>
          {token && (
            <div className="adm-actions">
              <button className="btn small ghost" onClick={load} disabled={state === 'loading'}>Actualiser</button>
              <button className="btn small ghost" onClick={() => logout()}>Déconnexion</button>
            </div>
          )}
        </div>
      </header>

      <main className="wrap adm-main">
        {!token ? (
          <LoginForm onLogin={login} error={error} />
        ) : (
          <>
            <h1>Demandes de contact</h1>
            <div className="chips" role="group" aria-label="Filtrer par statut">
              <button className="chip" aria-pressed={filter === ''} onClick={() => setFilter('')}>Toutes ({requests.length})</button>
              {STATUSES.map((s) => (
                <button key={s.value} className="chip" aria-pressed={filter === s.value} onClick={() => setFilter(s.value)}>
                  {s.label} ({counts[s.value]})
                </button>
              ))}
            </div>
            <p className="note" role="status">
              {state === 'loading' && 'Chargement… (le serveur peut mettre jusqu’à une minute à sortir de veille)'}
              {state === 'error' && `Erreur : ${error}`}
              {state === 'idle' && visible.length === 0 && 'Aucune demande pour ce filtre.'}
            </p>
            <div className="adm-list">
              {visible.map((r) => (
                <RequestCard key={r.id} req={r} onChangeStatus={changeStatus} saving={savingId === r.id} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
