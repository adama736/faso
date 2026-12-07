import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api';
import Logo from '../common/Logo';

const STATUSES = [
  { value: 'nouveau', label: 'Nouveau' },
  { value: 'en_cours', label: 'En cours' },
  { value: 'traite', label: 'Traité' },
];
const TABS = [
  { id: 'contacts', label: 'Demandes de contact' },
  { id: 'publications', label: 'Publications' },
  { id: 'maintenance', label: 'Maintenance' },
];
const TOKEN_KEY = 'sds-admin-token';
const WAKE_HINT = 'Chargement… (le serveur peut mettre jusqu’à une minute à sortir de veille)';

const formatDate = (iso) =>
  new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
const formatDay = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const today = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

function readToken() {
  try { return sessionStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; }
}
function storeToken(token) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch { /* stockage indisponible : le jeton reste en mémoire */ }
}

/* ---------- Connexion ---------- */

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

/* ---------- Demandes de contact ---------- */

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
      <div className="adm-foot">
        <time dateTime={req.created_at}>{formatDate(req.created_at)}</time>
        <label>
          <span className="sr">Statut de la demande {req.id}</span>
          <select value={req.status} disabled={saving} onChange={(e) => onChangeStatus(req.id, e.target.value)}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
      </div>
    </article>
  );
}

function ContactsPanel({ token, onError, reloadKey }) {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api.admin.contacts(token)
      .then((data) => { if (alive) setRequests(data); })
      .catch(onError)
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [token, onError, reloadKey]);

  const changeStatus = async (id, status) => {
    setSavingId(id);
    try {
      const updated = await api.admin.setStatus(token, id, status);
      setRequests((list) => list.map((r) => (r.id === id ? updated : r)));
    } catch (e) {
      onError(e);
    } finally {
      setSavingId(null);
    }
  };

  const counts = Object.fromEntries(STATUSES.map((s) => [s.value, requests.filter((r) => r.status === s.value).length]));
  const visible = filter ? requests.filter((r) => r.status === filter) : requests;

  return (
    <>
      <div className="chips" role="group" aria-label="Filtrer par statut">
        <button className="chip" aria-pressed={filter === ''} onClick={() => setFilter('')}>Toutes ({requests.length})</button>
        {STATUSES.map((s) => (
          <button key={s.value} className="chip" aria-pressed={filter === s.value} onClick={() => setFilter(s.value)}>
            {s.label} ({counts[s.value]})
          </button>
        ))}
      </div>
      <p className="note" role="status">
        {loading ? WAKE_HINT : visible.length === 0 && 'Aucune demande pour ce filtre.'}
      </p>
      <div className="adm-list">
        {visible.map((r) => (
          <RequestCard key={r.id} req={r} onChangeStatus={changeStatus} saving={savingId === r.id} />
        ))}
      </div>
    </>
  );
}

/* ---------- Publications ---------- */

const PUB_KINDS = [
  { value: 'annonce', label: 'Annonce', hint: 'Texte, avec une image facultative.' },
  { value: 'video', label: 'Vidéo', hint: 'Lien YouTube ou Vimeo, ou adresse d’un fichier .mp4.' },
  { value: 'image', label: 'Image', hint: 'Photo mise en avant ; le texte sert de légende.' },
];
const kindLabel = (k) => (PUB_KINDS.find((x) => x.value === k) || PUB_KINDS[0]).label;

const emptyPublication = () => ({
  kind: 'annonce', title: '', published_on: today(), summary: '', link_url: '', image_url: '', video_url: '', is_published: true,
});

function PublicationForm({ initial, onSave, onCancel, saving, error }) {
  const [pub, setPub] = useState({ kind: 'annonce', video_url: '', ...initial });
  const set = (field) => (e) =>
    setPub((p) => ({ ...p, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const kind = PUB_KINDS.find((k) => k.value === pub.kind) || PUB_KINDS[0];

  return (
    <form className="adm-pubform" onSubmit={(e) => { e.preventDefault(); onSave(pub); }}>
      <h2>{initial.id ? 'Modifier la publication' : 'Nouvelle publication'}</h2>
      <fieldset className="adm-kinds">
        <legend>Type de publication</legend>
        {PUB_KINDS.map((k) => (
          <label key={k.value} className="adm-check">
            <input type="radio" name="kind" value={k.value} checked={pub.kind === k.value} onChange={set('kind')} />
            {k.label}
          </label>
        ))}
        <small>{kind.hint}</small>
      </fieldset>
      <label htmlFor="pt">Titre<input id="pt" required minLength={3} maxLength={200} value={pub.title} onChange={set('title')} /></label>
      <div className="form-row">
        <label htmlFor="pd">Date<input id="pd" type="date" required value={pub.published_on} onChange={set('published_on')} /></label>
        <label className="adm-check" htmlFor="pv">
          <input id="pv" type="checkbox" checked={pub.is_published} onChange={set('is_published')} />
          Visible sur le site
        </label>
      </div>
      {pub.kind === 'video' && (
        <label htmlFor="pvu">Lien de la vidéo : https://www.youtube.com/watch?v=…, https://youtu.be/…, https://vimeo.com/… ou fichier .mp4
          <input id="pvu" required maxLength={500} pattern="(https?://|/)\S+" placeholder="https://youtu.be/…"
            value={pub.video_url || ''} onChange={set('video_url')} />
        </label>
      )}
      <label htmlFor="pi">
        {pub.kind === 'image' ? 'Image : adresse https://… ou chemin /images/…'
          : pub.kind === 'video' ? 'Image d’aperçu (facultatif) : adresse https://… ou chemin /images/…'
            : 'Image (facultatif) : adresse https://… ou chemin /images/…'}
        <input id="pi" required={pub.kind === 'image'} maxLength={500} pattern="(https?://|/)\S+" value={pub.image_url || ''} onChange={set('image_url')} />
      </label>
      {pub.image_url && /^(https?:\/\/|\/)\S+$/.test(pub.image_url) && (
        <img className="adm-preview" src={pub.image_url} alt="Aperçu de l’image" />
      )}
      <label htmlFor="ps">{pub.kind === 'image' ? 'Légende' : 'Texte'}
        <textarea id="ps" rows={5} required minLength={10} maxLength={2000} value={pub.summary} onChange={set('summary')} />
      </label>
      <label htmlFor="pl">Lien « En savoir plus » (facultatif)
        <input id="pl" type="url" placeholder="https://…" maxLength={500} value={pub.link_url || ''} onChange={set('link_url')} />
      </label>
      {error && <p className="form-status error" role="alert">{error}</p>}
      <div className="adm-actions">
        <button className="btn" type="submit" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'}</button>
        <button className="btn ghost" type="button" onClick={onCancel}>Annuler</button>
      </div>
    </form>
  );
}

function PublicationsPanel({ token, onError, reloadKey }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | publication (avec ou sans id)
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmId, setConfirmId] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api.admin.publications(token)
      .then((data) => { if (alive) setItems(data); })
      .catch(onError)
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [token, onError, reloadKey]);

  const save = async (pub) => {
    setSaving(true);
    setFormError('');
    const { id, created_at: _c, ...body } = pub;
    try {
      const saved = await api.admin.savePublication(token, body, id);
      setItems((list) => {
        const others = list.filter((p) => p.id !== saved.id);
        return [saved, ...others].sort((a, b) => b.published_on.localeCompare(a.published_on) || b.id - a.id);
      });
      setEditing(null);
    } catch (e) {
      if (e.status === 422) setFormError('Vérifiez les champs : titre (3 caractères min.), texte (10 min.), liens au format https://… ; une vidéo exige un lien vidéo, une image exige une image.');
      else if (e.status === 401 || e.status === 503) onError(e);
      else setFormError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    try {
      await api.admin.deletePublication(token, id);
      setItems((list) => list.filter((p) => p.id !== id));
    } catch (e) {
      onError(e);
    } finally {
      setConfirmId(null);
    }
  };

  if (editing) {
    return (
      <PublicationForm key={editing.id || 'new'} initial={editing} saving={saving} error={formError}
        onSave={save} onCancel={() => { setEditing(null); setFormError(''); }} />
    );
  }

  return (
    <>
      <div className="adm-actions">
        <button className="btn" onClick={() => setEditing(emptyPublication())}>+ Nouvelle publication</button>
      </div>
      <p className="note" role="status">
        {loading ? WAKE_HINT : items.length === 0 && 'Aucune publication. La section « Publications » reste masquée sur le site tant qu’il n’y en a pas.'}
      </p>
      <div className="adm-list">
        {items.map((p) => (
          <article key={p.id} className={'adm-req card ' + (p.is_published ? 'st-traite' : 'st-brouillon')}>
            <header>
              <b>{p.title}</b>
              <span className="tag">{kindLabel(p.kind)} · {p.is_published ? 'Visible' : 'Masquée'}</span>
            </header>
            <p className="adm-msg">{p.summary}</p>
            <div className="adm-foot">
              <time dateTime={p.published_on}>{formatDay(p.published_on)}</time>
              <div className="adm-actions">
                {confirmId === p.id ? (
                  <>
                    <span>Supprimer définitivement ?</span>
                    <button className="btn small adm-danger" onClick={() => remove(p.id)}>Oui, supprimer</button>
                    <button className="btn small ghost" onClick={() => setConfirmId(null)}>Non</button>
                  </>
                ) : (
                  <>
                    <button className="btn small ghost" onClick={() => setEditing(p)}>Modifier</button>
                    <button className="btn small ghost" onClick={() => setConfirmId(p.id)}>Supprimer</button>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

/* ---------- Maintenance ---------- */

function MaintenancePanel({ token, onError, reloadKey }) {
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(null); // état enregistré sur le serveur
  const [on, setOn] = useState(false);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState('');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api.status()
      .then((s) => {
        if (!alive) return;
        setCurrent(s);
        setOn(!!s.maintenance);
        setMessage(s.message || '');
      })
      .catch(onError)
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [onError, reloadKey]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved('');
    try {
      const s = await api.admin.setMaintenance(token, on, message);
      setCurrent(s);
      try { localStorage.setItem('sds-maintenance', JSON.stringify({ maintenance: s.maintenance, message: s.message || '' })); } catch { /* */ }
      setSaved(s.maintenance
        ? 'Maintenance activée : les visiteurs voient maintenant la page de maintenance.'
        : 'Maintenance désactivée : le site est de nouveau visible par tous.');
    } catch (err) {
      onError(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="note" role="status">{WAKE_HINT}</p>;

  const live = !!current?.maintenance;
  return (
    <form className="adm-mnt card" onSubmit={save}>
      <h2>Mode maintenance</h2>
      <p className={'adm-mnt-state' + (live ? ' on' : '')} role="status">
        <span className="adm-mnt-dot" aria-hidden="true" />
        {live ? 'Le site est actuellement EN MAINTENANCE.' : 'Le site est actuellement EN LIGNE.'}
        {current?.updated_at && <small className="note"> · modifié le {formatDate(current.updated_at)}</small>}
      </p>
      <p className="sub">
        Quand la maintenance est activée, les visiteurs voient une page « Site en maintenance » avec vos coordonnées.
        Vous seul (connecté ici) continuez de voir le site normal.
      </p>
      <label className="adm-switch">
        <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} />
        <span className="trk" aria-hidden="true" />
        {on ? 'Maintenance activée' : 'Maintenance désactivée'}
      </label>
      <label htmlFor="mm">Message affiché aux visiteurs (facultatif)
        <textarea id="mm" rows={3} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)}
          placeholder="Ex. : Notre site est en cours de mise à jour. Retour prévu ce soir à 18 h." />
      </label>
      {saved && <p className="form-status sent" role="status">{saved}</p>}
      <div className="adm-actions">
        <button className="btn" type="submit" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'}</button>
        <a className="btn ghost" href="#/maintenance">Voir l’aperçu</a>
      </div>
    </form>
  );
}

/* ---------- Page ---------- */

export default function AdminPage() {
  const [token, setToken] = useState(readToken);
  const [tab, setTab] = useState('contacts');
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const logout = useCallback((message = '') => {
    storeToken('');
    setToken('');
    setError(message);
  }, []);

  const handleError = useCallback((e) => {
    if (e.status === 401) logout('Jeton invalide.');
    else if (e.status === 503) logout('L’administration est désactivée sur le serveur (ADMIN_TOKEN non défini).');
    else setError(`Erreur : ${e.message}`);
  }, [logout]);

  const login = (value) => { storeToken(value); setError(''); setToken(value); };

  return (
    <div className="adm">
      <header className="adm-bar">
        <div className="wrap">
          <a href="#" className="adm-brand" aria-label="Retour au site"><Logo /></a>
          {token && (
            <div className="adm-actions">
              <button className="btn small ghost" onClick={() => { setError(''); setReloadKey((k) => k + 1); }}>Actualiser</button>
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
            <div className="tabs" role="tablist" aria-label="Rubriques">
              {TABS.map((t) => (
                <button key={t.id} className="tab" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</button>
              ))}
            </div>
            {error && <p className="form-status error" role="alert">{error}</p>}
            {tab === 'contacts' && <ContactsPanel token={token} onError={handleError} reloadKey={reloadKey} />}
            {tab === 'publications' && <PublicationsPanel token={token} onError={handleError} reloadKey={reloadKey} />}
            {tab === 'maintenance' && <MaintenancePanel token={token} onError={handleError} reloadKey={reloadKey} />}
          </>
        )}
      </main>
    </div>
  );
}
