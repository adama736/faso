import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../hooks/usePageEffects';

/** Barre de progression de lecture + bouton « haut de page ». */
export default function ScrollExtras({ hideTopButton }) {
  const [progress, setProgress] = useState(0);
  const [showUp, setShowUp] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
      setShowUp(scrollY >= 600);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div id="pg" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <button id="up" className="btn small" aria-label="Haut de page" hidden={!showUp || hideTopButton}
        onClick={() => scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}>↑</button>
    </>
  );
}
