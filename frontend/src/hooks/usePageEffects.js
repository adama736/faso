import { useEffect } from 'react';

export const prefersReducedMotion = () =>
  matchMedia('(prefers-reduced-motion:reduce)').matches;

/**
 * Effets visuels globaux, repris du site d'origine :
 * - apparition progressive des blocs .rv et compteurs [data-n]
 * - apparition en cascade des cartes .build-card / .expertise-card
 * - halo qui suit le pointeur sur les cartes
 */
export function usePageEffects() {
  useEffect(() => {
    document.documentElement.classList.add('js');
    const reduce = prefersReducedMotion();
    const observers = [];

    // .rv + compteurs
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.remove('pre');
      io.unobserve(el);
      el.querySelectorAll('[data-n]').forEach((n) => {
        if (reduce) return;
        const to = +n.dataset.n, t0 = performance.now();
        (function step(t) {
          const p = Math.min(1, (t - t0) / 1200);
          n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    }), { threshold: 0.15 });
    document.querySelectorAll('.rv').forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) el.classList.add('pre');
      io.observe(el);
    });
    observers.push(io);

    // cartes en cascade
    if (!reduce) {
      const pop = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); pop.unobserve(e.target); }
      }), { threshold: 0.15 });
      document.querySelectorAll('.build-card,.expertise-card').forEach((el) => {
        el.style.setProperty('--d', ([...el.parentNode.children].indexOf(el) % 5) * 0.09 + 's');
        el.classList.add('pop');
        pop.observe(el);
      });
      observers.push(pop);
    }

    // halo au survol
    const onMove = (e) => {
      const t = e.target.closest?.('.card,.person,button.proj,.build-card,.expertise-card');
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty('--x', e.clientX - r.left + 'px');
      t.style.setProperty('--y', e.clientY - r.top + 'px');
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      observers.forEach((o) => o.disconnect());
      document.removeEventListener('pointermove', onMove);
    };
  }, []);
}
