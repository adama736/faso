import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../../config/site';
import { usePreferences } from '../../hooks/usePreferences';
import Logo from '../common/Logo';
import '../../styles/header.css';

// toutes les sections citées dans le menu (liens et sous-liens)
const TRACKED = [...new Set(NAV_LINKS.flatMap((l) => [l, ...(l.children ?? [])]).map((l) => l.href.slice(1)).concat('contact'))];
const isOn = (l, active) => [l, ...(l.children ?? [])].some((c) => c.href.slice(1) === active);
const MOBILE_MAX = 1100; // au-delà, le menu mobile est masqué (voir header.css)

const Mail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M4 7l8 6 8-6" />
  </svg>
);

/** Commandes d'affichage : A−, A+ et thème clair/sombre (un seul composant, affiché dans la barre ou le menu mobile). */
function DisplayTools({ prefs }) {
  return (
    <div className="tool-group" role="group" aria-label="Affichage">
      <button type="button" onClick={prefs.decreaseFont} aria-label="Réduire la taille du texte">A−</button>
      <button type="button" onClick={prefs.increaseFont} aria-label="Augmenter la taille du texte">A+</button>
      <button type="button" onClick={prefs.toggleTheme} aria-label="Changer de thème clair ou sombre">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none" />
        </svg>
      </button>
    </div>
  );
}

export default function Header() {
  const prefs = usePreferences();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);

  // transparence de l'en-tête + rubrique active : la dernière section passée l'emporte
  useEffect(() => {
    const onScroll = () => {
      setScrolled(scrollY > 10);
      let cur = null, best = -Infinity;
      TRACKED.forEach((id) => {
        const s = document.getElementById(id);
        if (!s) return;
        const top = s.getBoundingClientRect().top;
        if (top < innerHeight * 0.4 && top > best) { best = top; cur = id; }
      });
      setActive(cur);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);

  // menu mobile ouvert : Échap ferme, la page derrière ne défile plus, fermeture si l'écran s'élargit
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    const onResize = () => { if (innerWidth > MOBILE_MAX) setMenuOpen(false); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('menu-open'); // masque le bouton flottant « Poser une question »
    addEventListener('keydown', onKey);
    addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      document.body.classList.remove('menu-open');
      removeEventListener('keydown', onKey);
      removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={'nav' + (scrolled ? ' sc' : '')} id="top">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Sahel Digital Système, accueil">
            <Logo size={50} />
            <span className="bt">Sahel Digital Système<small>Technologie · Finance · Innovation</small></span>
          </a>
          <nav className="links" aria-label="Navigation principale">
            {NAV_LINKS.map((l) => (
              <div className={'nl' + (l.children ? ' has-dd' : '')} key={l.href}>
                <a href={l.href} className={isOn(l, active) ? 'on' : undefined} aria-current={isOn(l, active) ? 'location' : undefined}>
                  {l.label}{l.children && <span className="caret" aria-hidden="true" />}
                </a>
                {l.children && (
                  <div className="dd">
                    {l.children.map((c) => (
                      <a key={c.href + c.label} href={c.href} className={active === c.href.slice(1) ? 'on' : undefined}>{c.label}</a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="nav-actions">
            <DisplayTools prefs={prefs} />
            <a className="nav-cta" href="#contact"><Mail /><span>Contact</span></a>
            <button type="button" className="burger" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen}
              aria-controls="mob" onClick={() => setMenuOpen((o) => !o)}>
              <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <nav className={'mob' + (menuOpen ? ' open' : '')} id="mob" aria-label="Menu mobile" inert={menuOpen ? undefined : ''}
        onClick={(e) => { if (e.target.closest('a')) setMenuOpen(false); }}>
        {NAV_LINKS.map((l) => (l.children
          ? <div className="mob-group" key={l.href}>
              <span className="mob-title">{l.label}</span>
              {l.children.map((c) => (
                <a key={c.href + c.label} href={c.href} className={'mob-sub' + (active === c.href.slice(1) ? ' on' : '')}>{c.label}</a>
              ))}
            </div>
          : <a key={l.href} href={l.href} className={isOn(l, active) ? 'on' : undefined}>{l.label}</a>))}
        <div className="mob-foot">
          <a className="nav-cta mob-cta" href="#contact"><Mail /><span>Nous contacter</span></a>
          <DisplayTools prefs={prefs} />
        </div>
      </nav>
    </>
  );
}
