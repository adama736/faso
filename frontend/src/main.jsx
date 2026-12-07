import React, { lazy, Suspense, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import MaintenancePage from './components/MaintenancePage';
import { api } from './services/api';
import './styles/global.css';
import './styles/additions.css';
import './styles/home.css';

// L'espace d'administration n'est chargé que si on l'ouvre (site/#/admin).
const AdminPage = lazy(() => import('./components/admin/AdminPage'));
// Pages dédiées : mentions légales, confidentialité, accessibilité (liens du pied de page)
const LegalPage = lazy(() => import('./components/LegalPage'));
const LEGAL = ['mentions-legales', 'confidentialite', 'accessibilite'];

const route = () => {
  const h = window.location.hash;
  if (h.startsWith('#/admin')) return 'admin';
  if (h.startsWith('#/maintenance')) return 'preview'; // aperçu de la page de maintenance
  if (LEGAL.includes(h.slice(2))) return 'legal:' + h.slice(2);
  return 'site';
};

// Solution de secours : VITE_MAINTENANCE=true au moment de la construction force la maintenance, même sans API.
const FORCED = import.meta.env.VITE_MAINTENANCE === 'true';
const STATUS_KEY = 'sds-maintenance';

function readCachedStatus() {
  try { return JSON.parse(localStorage.getItem(STATUS_KEY)) || { maintenance: false }; } catch { return { maintenance: false }; }
}
function isAdminLoggedIn() {
  try { return !!sessionStorage.getItem('sds-admin-token'); } catch { return false; }
}

function Root() {
  const [page, setPage] = useState(route);
  // Dernier état connu : évite d'afficher le site une seconde avant la page de maintenance.
  const [status, setStatus] = useState(readCachedStatus);

  useEffect(() => {
    const onHash = () => setPage(route());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Retour d'une page dédiée vers une section du site (#apropos…) : la section
  // n'existait pas encore au moment du changement d'adresse, on y défile une fois affichée.
  const [lastPage, setLastPage] = useState(page);
  useEffect(() => {
    if (page === lastPage) return;
    setLastPage(page);
    const h = window.location.hash;
    if (page !== 'site' || !h || h.startsWith('#/')) return;
    requestAnimationFrame(() => document.getElementById(decodeURIComponent(h.slice(1)))?.scrollIntoView());
  }, [page, lastPage]);

  useEffect(() => {
    if (FORCED) return;
    let alive = true;
    api.status()
      .then((s) => {
        if (!alive) return;
        const next = { maintenance: !!s.maintenance, message: s.message || '' };
        setStatus(next);
        try { localStorage.setItem(STATUS_KEY, JSON.stringify(next)); } catch { /* stockage indisponible */ }
      })
      .catch(() => { /* API injoignable : le site reste affiché normalement */ });
    return () => { alive = false; };
  }, [page]);

  if (page === 'admin') {
    return (
      <Suspense fallback={<p className="note" style={{ padding: '2rem' }}>Chargement…</p>}>
        <AdminPage />
      </Suspense>
    );
  }
  if (page === 'preview') return <MaintenancePage message={status.message} preview />;
  if (page.startsWith('legal:') && !(FORCED || status.maintenance)) {
    return (
      <Suspense fallback={<p className="note" style={{ padding: '2rem' }}>Chargement…</p>}>
        <LegalPage slug={page.slice(6)} />
      </Suspense>
    );
  }

  if (FORCED || status.maintenance) {
    // L'administrateur connecté (même onglet) continue de voir le site, avec un bandeau.
    if (!FORCED && isAdminLoggedIn()) {
      return (
        <>
          <App />
          <p className="mnt-adminbar" role="status">
            Mode maintenance actif : les visiteurs voient la page de maintenance. <a href="#/admin">Gérer</a>
          </p>
        </>
      );
    }
    return <MaintenancePage message={status.message} />;
  }
  return <App />;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
