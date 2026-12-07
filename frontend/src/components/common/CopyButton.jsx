import { useState } from 'react';

export default function CopyButton({ value, className }) {
  const [label, setLabel] = useState('Copier');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setLabel('Copié');
    } catch {
      setLabel(value);
    }
    setTimeout(() => setLabel('Copier'), 1800);
  };

  return (
    <button type="button" className={className} onClick={copy}
      aria-label={label === 'Copier' ? `Copier le numéro ${value}` : undefined} aria-live="polite">
      {label}
    </button>
  );
}
