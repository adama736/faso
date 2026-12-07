import { useCallback, useEffect, useRef, useState } from 'react';
import { waLink } from '../../config/site';
import { useContent } from '../../hooks/useContent';
import Flag from '../common/Flag';
import Heading from '../common/Heading';

const DELAY = 4000; // défilement automatique, en millisecondes
const SWIPE = 40;   // distance minimale d'un balayage tactile, en pixels

function usePrefersReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(query).matches);
  useEffect(() => {
    const mq = matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

export default function International() {
  const countries = useContent('countries');
  const count = countries.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduced = usePrefersReducedMotion();
  const touchX = useRef(null);

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count]);
  const current = countries[Math.min(index, count - 1)];

  // Pas d'animation automatique si l'utilisateur a demandé moins de mouvement.
  const playing = !reduced && !hovered && !focused && !hidden && count > 1;

  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => go(index + 1), DELAY);
    return () => clearTimeout(t);
  }, [playing, index, go]);

  // Pause quand l'onglet n'est pas visible.
  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
  };
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) >= SWIPE) go(index + (dx < 0 ? 1 : -1));
  };

  if (!current) return null;

  return (
    <section id="portfolio" className="alt">
      <div className="wrap two">
        <Heading eyebrow="International" title="Présence et zones d’intervention"
          sub="Implantée au Burkina Faso et au Mali, SDS intervient pour les États et les institutions de plusieurs pays d’Afrique. Choisissez un pays pour en savoir plus." />
        <div
          className={'ic' + (reduced ? ' ic-still' : '')}
          role="region" aria-roledescription="carrousel" aria-label="Pays d’intervention de SDS"
          tabIndex={0} onKeyDown={onKeyDown}
          onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
          onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
        >
          <div className="ic-top">
            <span className="ic-count" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}<i>/</i>{String(count).padStart(2, '0')}
            </span>
            <div className="ic-arrows">
              <button type="button" onClick={() => go(index - 1)} aria-label="Pays précédent">‹</button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Pays suivant">›</button>
            </div>
          </div>

          {/* Toutes les diapositives occupent la même case : hauteur stable, fondu enchaîné. */}
          <div className="ic-stage" aria-live={playing ? 'off' : 'polite'}>
            {countries.map((c, i) => (
              <article key={c.id} className={'ic-slide' + (i === index ? ' on' : '')}
                aria-hidden={i !== index} role="group" aria-roledescription="diapositive"
                aria-label={`${i + 1} sur ${count} : ${c.name}`}>
                <p className="ic-kind">{c.is_headquarters ? 'Implantation · Bureau SDS' : 'Zone d’intervention'}</p>
                <h3 className="ic-name"><Flag country={c.name} />{c.name}</h3>
                <p className="ic-desc">{c.description}</p>
                <a className="ic-link" tabIndex={i === index ? 0 : -1}
                  href={waLink(`Bonjour SDS, je souhaite en savoir plus sur votre positionnement : ${c.name}.`)}>
                  Demander le détail <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>

          <div className="ic-dots" role="group" aria-label="Choisir un pays">
            {countries.map((c, i) => (
              <button key={c.id} type="button" className={'ic-dot' + (i === index ? ' on' : '')}
                aria-label={c.name} aria-current={i === index || undefined} onClick={() => go(i)}>
                <span className="ic-bar">
                  {i === index && playing && <span className="ic-prog" key={index} style={{ animationDuration: `${DELAY}ms` }} />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
