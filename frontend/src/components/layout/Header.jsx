import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../../config/site';
import { usePreferences } from '../../hooks/usePreferences';
import Logo from '../common/Logo';

// toutes les sections citées dans le menu (liens et sous-liens)
const TRACKED = [...new Set(NAV_LINKS.flatMap((l) => [l, ...(l.children ?? [])]).map((l) => l.href.slice(1)).concat('contact'))];
const isOn = (l, active) => [l, ...(l.children ?? [])].some((c) => c.href.slice(1) === active);

export default function Header() {
  const { decreaseFont, increaseFont, toggleTheme } = usePreferences();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);

  // ombre de l'en-tête + lien actif : la dernière section passée l'emporte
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

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className={'nav' + (scrolled ? ' sc' : '')} id="top">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Sahel Digital Système, accueil">
            <Logo size={52} />
            <span className="bt">Sahel Digital Système<small>Technologie · Finance · Innovation</small></span>
          </a>
          <nav className="links" aria-label="Navigation principale">
            {NAV_LINKS.map((l) => (
              <div className={'nl' + (l.children ? ' has-dd' : '')} key={l.href}>
                <a href={l.href} className={isOn(l, active) ? 'on' : undefined}>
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
          <a className="nav-cta" href="#contact">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M4 7l8 6 8-6" />
            </svg>
            <span>Contact</span>
          </a>
          <div className="tools">
            <div className="tool-group" role="group" aria-label="Affichage">
              <button onClick={decreaseFont} aria-label="Réduire la taille du texte">A−</button>
              <button onClick={increaseFont} aria-label="Augmenter la taille du texte">A+</button>
              <button onClick={toggleTheme} aria-label="Changer de thème clair ou sombre">◐</button>
            </div>
            <button className="burger" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} aria-controls="mob"
              onClick={() => setMenuOpen((o) => !o)}>
              <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <nav className={'mob' + (menuOpen ? ' open' : '')} id="mob" aria-label="Menu mobile"
        onClick={(e) => { if (e.target.closest('a')) setMenuOpen(false); }}>
        {NAV_LINKS.map((l) => (l.children
          ? <div className="mob-group" key={l.href}>
              <span className="mob-title">{l.label}</span>
              {l.children.map((c) => <a key={c.href + c.label} href={c.href} className="mob-sub">{c.label}</a>)}
            </div>
          : <a key={l.href} href={l.href}>{l.label}</a>))}
        <a className="mob-cta" href="#contact">Nous contacter</a>
      </nav>
    </>
  );
}
