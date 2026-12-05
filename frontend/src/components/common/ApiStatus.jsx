/** Message affiché pendant le chargement ou en cas d'erreur de l'API. */
export default function ApiStatus({ loading, error }) {
  if (loading) return <p className="note" role="status">Chargement…</p>;
  if (error) return <p className="note" role="status">Contenu momentanément indisponible. Contactez-nous sur WhatsApp ou par téléphone.</p>;
  return null;
}
