import { useEffect, useState } from 'react';
import { FALLBACK } from '../content/fallback';
import { api } from '../services/api';

/**
 * Contenu du site : useContent('projects') → tableau toujours rempli.
 * Affiche d'abord le contenu de secours, puis celui de l'API s'il est disponible et non vide.
 */
export function useContent(key) {
  const [data, setData] = useState(FALLBACK[key]);

  useEffect(() => {
    let alive = true;
    api[key]()
      .then((fresh) => { if (alive && Array.isArray(fresh) && fresh.length) setData(fresh); })
      .catch(() => { /* on garde le contenu de secours */ });
    return () => { alive = false; };
  }, [key]);

  return data;
}
