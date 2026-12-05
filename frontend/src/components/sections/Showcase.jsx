import { useEffect, useRef, useState } from 'react';
import { SLIDES, TEAM_FALLBACK } from '../../content/static';
import { useApi } from '../../hooks/useApi';
import { api } from '../../services/api';

/** Diaporama « SDS en un coup d'œil ». */
export default function Showcase() {
  const { data } = useApi(api.team);
  const team = data?.length ? data : TEAM_FALLBACK;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const rootRef = useRef(null);
  const startX = useRef(null);

  const go = (n) => setIndex((n + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const io = new IntersectionObserver((es) => setOffscreen(!es[0].isIntersecting));
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  const classes = ['show', hold && 'hold', paused && 'paused', offscreen && 'off'].filter(Boolean).join(' ');

  return (
    <div className={classes} id="show" ref={rootRef} role="region" aria-roledescription="carrousel"
      aria-label="Domaines d’intervention de SDS"
      onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(index + 1); else if (e.key === 'ArrowLeft') go(index - 1); }}>
      <div className="wrap">
        <div className="sh-head"><div className="eyebrow">En images</div><h2>SDS en un coup d’œil</h2></div>
        <div className="sh-stage"
          onPointerDown={(e) => { startX.current = e.clientX; }}
          onPointerUp={(e) => {
            if (startX.current !== null && Math.abs(e.clientX - startX.current) > 50) go(index + (e.clientX < startX.current ? 1 : -1));
            startX.current = null;
          }}>
          {SLIDES.map((s, k) => (
            <article key={s.title} className={'sl' + (k === index ? ' on' : '')} role="group" aria-roledescription="diapositive"
              aria-label={`${k + 1} sur ${SLIDES.length}`} aria-hidden={k !== index}
              style={{ '--c1': s.colors[0], '--c2': s.colors[1] }}>
              <div>
                <span className="tag">{s.tag}</span><h3>{s.title}</h3><p>{s.text}</p>
                <a className="btn small" href={s.cta.href}>{s.cta.label}</a>
              </div>
              {s.showTeam ? (
                <div className="pf">
                  {team.map((m) => (
                    <figure key={m.id}>
                      <img src={m.photo_url} width="400" height="500" alt={`Portrait de ${m.full_name}, ${m.role}`} loading="lazy" />
                      <figcaption><b>{m.full_name}</b><span>{m.role}</span></figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <ul className="sk">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              )}
            </article>
          ))}
        </div>
        <div className="sh-ctl">
          <button className="sh-b" aria-label="Diapositive précédente" onClick={() => go(index - 1)}>←</button>
          <div className="dots">
            {SLIDES.map((_, k) => (
              <button key={k} aria-label={`Aller à la diapositive ${k + 1}`} aria-current={k === index} onClick={() => go(k)} />
            ))}
          </div>
          <div className="trk" aria-hidden="true">
            {/* la clé relance l'animation de la barre à chaque diapositive */}
            <div className="bar" key={index} onAnimationEnd={() => go(index + 1)} />
          </div>
          <button className="sh-b" onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Reprendre le défilement' : 'Mettre en pause le défilement'}>{paused ? '▶' : '❚❚'}</button>
          <button className="sh-b" aria-label="Diapositive suivante" onClick={() => go(index + 1)}>→</button>
        </div>
      </div>
    </div>
  );
}
