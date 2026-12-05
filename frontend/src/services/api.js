// Client HTTP unique pour parler au backend FastAPI.

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const res = await fetch(BASE_URL + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const error = new Error(`Erreur API ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

// Les lectures sont mises en cache : plusieurs composants peuvent demander
// la même ressource (ex. l'équipe) sans multiplier les appels.
const cache = new Map();
function cachedGet(path) {
  if (!cache.has(path)) {
    cache.set(path, request(path).catch((e) => { cache.delete(path); throw e; }));
  }
  return cache.get(path);
}

export const api = {
  projects: () => cachedGet('/projects'),
  divisions: () => cachedGet('/divisions'),
  countries: () => cachedGet('/countries'),
  team: () => cachedGet('/team'),
  faq: () => cachedGet('/faq'),
  documents: () => cachedGet('/documents'),
  sendContact: (data) => request('/contact', { method: 'POST', body: JSON.stringify(data) }),
  chat: (message) => request('/chat', { method: 'POST', body: JSON.stringify({ message }) }),
};
