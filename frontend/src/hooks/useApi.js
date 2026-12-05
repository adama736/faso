import { useEffect, useState } from 'react';

/** Charge une ressource de l'API : useApi(api.projects) → { data, loading, error } */
export function useApi(fetcher) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let alive = true;
    fetcher()
      .then((data) => alive && setState({ data, loading: false, error: null }))
      .catch((error) => alive && setState({ data: null, loading: false, error }));
    return () => { alive = false; };
  }, [fetcher]);

  return state;
}
