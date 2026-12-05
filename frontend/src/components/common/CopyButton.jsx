import { useState } from 'react';

export default function CopyButton({ value }) {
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

  return <button type="button" onClick={copy}>{label}</button>;
}
