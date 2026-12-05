import { useEffect, useState } from 'react';

// Thème clair/sombre et taille du texte, mémorisés sur l'appareil du visiteur.

const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key, value) => { try { localStorage.setItem(key, value); } catch { /* stockage indisponible */ } };

export function usePreferences() {
  const [fontSize, setFontSize] = useState(() => Number(read('sds-fs')) || 100);
  const [theme, setTheme] = useState(() => read('sds-th'));

  useEffect(() => {
    document.documentElement.style.fontSize = fontSize + '%';
    write('sds-fs', fontSize);
  }, [fontSize]);

  useEffect(() => {
    if (!theme) return;
    document.documentElement.dataset.theme = theme;
    write('sds-th', theme);
  }, [theme]);

  const changeFont = (delta) => setFontSize((v) => Math.max(85, Math.min(140, v + delta)));

  const toggleTheme = () => {
    const isDark = theme
      ? theme === 'dark'
      : matchMedia('(prefers-color-scheme:dark)').matches;
    setTheme(isDark ? 'light' : 'dark');
  };

  return { decreaseFont: () => changeFont(-10), increaseFont: () => changeFont(10), toggleTheme };
}
