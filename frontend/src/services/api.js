// Client HTTP unique pour parler au backend FastAPI.

// En production : frontend/.env.production. En développement : /api (proxy Vite vers le backend local).
// (L'ancienne variable VITE_API_URL n'est plus lue : elle pointait vers une adresse sans serveur.)
const BASE_URL = (import.meta.env.VITE_SDS_API_URL || '/api').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(status, detail) {
    super(detail || `Erreur API ${status}`);
    this.status = status;
  }
}

async function request(path, { headers, timeout = 20000, ...options } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  let res;
  try {
    res = await fetch(BASE_URL + path, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...headers },
      signal: controller.signal,
    });
  } catch {
    throw new ApiError(0, 'Serveur injoignable');
  } finally {
    clearTimeout(timer);
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(res.status, typeof body.detail === 'string' ? body.detail : undefined);
  }
  return res.status === 204 ? null : res.json();
}

// Les lectures sont mises en cache : plusieurs composants peuvent demander
// la même ressource (ex. l'équipe) sans multiplier les appels.
const cache = new Map();
function cachedGet(path) {
  if (!cache.has(path)) {
    // Délai long : l'offre gratuite de Render peut mettre ~50 s à sortir de veille.
    cache.set(path, request(path, { timeout: 60000 }).catch((e) => { cache.delete(path); throw e; }));
  }
  return cache.get(path);
}

const auth = (token) => ({ Authorization: `Bearer ${token}` });

export const api = {
  projects: () => cachedGet('/projects'),
  divisions: () => cachedGet('/divisions'),
  countries: () => cachedGet('/countries'),
  team: () => cachedGet('/team'),
  faq: () => cachedGet('/faq'),
  documents: () => cachedGet('/documents'),
  publications: () => cachedGet('/publications'),
  // Sans cache : l'état doit être relu à chaque chargement.
  status: (timeout = 60000) => request('/status', { timeout, cache: 'no-store' }),
  sendContact: (data) => request('/contact', { method: 'POST', body: JSON.stringify(data), timeout: 60000 }),
  chat: (message) => request('/chat', { method: 'POST', body: JSON.stringify({ message }), timeout: 60000 }),

  admin: {
    contacts: (token, status) =>
      request('/admin/contacts' + (status ? `?status=${encodeURIComponent(status)}` : ''), { headers: auth(token), timeout: 60000 }),
    setStatus: (token, id, status) =>
      request(`/admin/contacts/${id}`, { method: 'PATCH', headers: auth(token), body: JSON.stringify({ status }) }),
    publications: (token) => request('/admin/publications', { headers: auth(token), timeout: 60000 }),
    savePublication: (token, pub, id) =>
      request(id ? `/admin/publications/${id}` : '/admin/publications',
        { method: id ? 'PUT' : 'POST', headers: auth(token), body: JSON.stringify(pub) }),
    deletePublication: (token, id) =>
      request(`/admin/publications/${id}`, { method: 'DELETE', headers: auth(token) }),
    setMaintenance: (token, maintenance, message) =>
      request('/admin/maintenance', { method: 'PUT', headers: auth(token), body: JSON.stringify({ maintenance, message }) }),
  },
};
