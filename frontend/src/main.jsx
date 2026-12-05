import React, { lazy, Suspense, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/global.css';
import './styles/additions.css';

// L'espace d'administration n'est chargé que si on l'ouvre (site/#/admin).
const AdminPage = lazy(() => import('./components/admin/AdminPage'));
const isAdminHash = () => window.location.hash.startsWith('#/admin');

function Root() {
  const [admin, setAdmin] = useState(isAdminHash);

  useEffect(() => {
    const onHash = () => setAdmin(isAdminHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (!admin) return <App />;
  return (
    <Suspense fallback={<p className="note" style={{ padding: '2rem' }}>Chargement…</p>}>
      <AdminPage />
    </Suspense>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
