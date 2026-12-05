import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../../config/site';
import { usePreferences } from '../../hooks/usePreferences';
import Logo from '../common/Logo';

// dans l'ordre de la page : la dernière section passée l'emporte
const TRACKED = ['expertises', 'vitrine', 'divisions', 'approche', 'equipe', 'contact'];

export default function Header() {
  const { decreaseFont, increaseFont, toggleTheme } = usePreferences();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);

  // ombre de l'en-tête + lien actif selon la section visible
  useEffect(() => {
    const onScroll = () => {
      setScrolled(scrollY > 10);
      let cur = null;
      TRACKED.forEach((id) => {
        const s = document.getElementById(id);
        if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = id;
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

  const links = NAV_LINKS.map((l) => (
    <a key={l.href} href={l.href} className={active === l.href.slice(1) ? 'on' : undefined}>{l.label}</a>
  ));

  return (
    <>
      <header className={'nav' + (scrolled ? ' sc' : '')} id="top">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Sahel Digital Système, accueil">
            <Logo size={44} />
            <span className="bt">Sahel Digital Système</span>
          </a>
          <nav className="links" aria-label="Navigation principale">{links}</nav>
          <a className="nav-cta" href="#contact">✉ <span>Contactez-nous</span></a>
          <div className="tools">
            <div className="tool-group" role="group" aria-label="Affichage">
              <button onClick={decreaseFont} aria-label="Réduire la taille du texte">A−</button>
              <button onClick={increaseFont} aria-label="Augmenter la taille du texte">A+</button>
              <button onClick={toggleTheme} aria-label="Changer de thème clair ou sombre">◐</button>
            </div>
            <button className="burger" aria-label="Ouvrir le menu" aria-expanded={menuOpen} aria-controls="mob"
              onClick={() => setMenuOpen((o) => !o)}>{menuOpen ? '✕' : '☰'}</button>
          </div>
        </div>
      </header>
      <nav className={'mob' + (menuOpen ? ' open' : '')} id="mob" aria-label="Menu mobile"
        onClick={(e) => { if (e.target.closest('a')) setMenuOpen(false); }}>
        {links}
        <a className="mob-cta" href="#contact">✉ Contactez-nous</a>
      </nav>
    </>
  );
}
