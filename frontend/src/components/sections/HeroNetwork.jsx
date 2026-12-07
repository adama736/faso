import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../hooks/usePageEffects';

/** Réseau de points animé en fond du hero (canvas). */
export default function HeroNetwork() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const x = cv.getContext('2d');
    const reduce = prefersReducedMotion();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W, H, N = [], run = true, vis = true, id;

    const col = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

    function size() {
      const r = cv.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(55, (W * H) / 19000)); // réseau discret : moins de points
      N = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      }));
    }

    function draw() {
      x.clearRect(0, 0, W, H);
      const a = col('--accent'), t = col('--teal');
      N.forEach((p) => {
        if (reduce) return;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      });
      for (let i = 0; i < N.length; i++) {
        for (let j = i + 1; j < N.length; j++) {
          const d = Math.hypot(N[i].x - N[j].x, N[i].y - N[j].y);
          if (d < 130) {
            x.globalAlpha = (1 - d / 130) * 0.26; x.strokeStyle = t;
            x.beginPath(); x.moveTo(N[i].x, N[i].y); x.lineTo(N[j].x, N[j].y); x.stroke();
          }
        }
      }
      x.globalAlpha = 0.55; x.fillStyle = a;
      N.forEach((p, i) => { x.beginPath(); x.arc(p.x, p.y, i % 9 === 0 ? 2.4 : 1.5, 0, 7); x.fill(); });
      if (!reduce && run) id = requestAnimationFrame(draw);
    }

    const update = () => {
      const on = vis && !document.hidden;
      if (on && !run) { run = true; draw(); }
      else if (!on && run) { run = false; cancelAnimationFrame(id); }
    };
    const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; update(); });
    io.observe(cv);
    const onResize = () => { size(); if (reduce) draw(); };
    document.addEventListener('visibilitychange', update);
    addEventListener('resize', onResize);

    size(); draw();
    return () => {
      run = false; cancelAnimationFrame(id); io.disconnect();
      document.removeEventListener('visibilitychange', update);
      removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas id="net" ref={ref} aria-hidden="true" />;
}
