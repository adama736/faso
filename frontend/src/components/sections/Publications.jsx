import { useEffect, useRef, useState } from 'react';
import { useContent } from '../../hooks/useContent';
import Heading from '../common/Heading';
import '../../styles/publications.css';

const formatDay = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

const KINDS = [
  { id: 'annonce', label: 'Annonces', one: 'Annonce' },
  { id: 'video', label: 'Vidéos', one: 'Vidéo' },
  { id: 'image', label: 'Images', one: 'Image' },
];
const kindOf = (p) => KINDS.find((k) => k.id === p.kind) || KINDS[0];

/**
 * Reconnaît le lien vidéo saisi dans l'administration :
 * YouTube ou Vimeo (lecteur intégré, chargé seulement après un clic),
 * fichier vidéo (.mp4, .webm…), sinon simple lien.
 */
export function parseVideo(url) {
  if (!url) return null;
  let u;
  try { u = new URL(url, location.origin); } catch { return { type: 'link', url }; }
  const host = u.hostname.replace(/^www\.|^m\./, '');
  let id = null;
  if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{6,})/) || [])[1];
  }
  if (id && /^[\w-]{6,}$/.test(id)) {
    return { type: 'embed', host: 'YouTube', src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` };
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const v = (u.pathname.match(/(\d{6,})/) || [])[1];
    if (v) return { type: 'embed', host: 'Vimeo', src: `https://player.vimeo.com/video/${v}?autoplay=1&dnt=1` };
  }
  if (/\.(mp4|webm|ogg|mov)$/i.test(u.pathname)) return { type: 'file', url };
  return { type: 'link', url };
}

const Play = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
);

function Video({ pub }) {
  const [playing, setPlaying] = useState(false);
  const v = parseVideo(pub.video_url);
  if (!v) return null;

  if (v.type === 'file') {
    return (
      <div className="pb-media">
        <video controls preload="metadata" poster={pub.image_url || undefined} src={v.url}>
          <a href={v.url}>Télécharger la vidéo</a>
        </video>
      </div>
    );
  }
  if (v.type === 'embed') {
    return (
      <div className="pb-media">
        {playing ? (
          <iframe src={v.src} title={pub.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button type="button" className="pb-play" onClick={() => setPlaying(true)} aria-label={`Lire la vidéo : ${pub.title}`}>
            {pub.image_url && <img src={pub.image_url} alt="" loading="lazy" />}
            <span className="pb-play-ic"><Play /></span>
            <small>Vidéo hébergée par {v.host} · chargée après votre clic</small>
          </button>
        )}
      </div>
    );
  }
  return (
    <a className="pb-media pb-play" href={v.url} target="_blank" rel="noopener noreferrer" aria-label={`Voir la vidéo : ${pub.title} (nouvel onglet)`}>
      {pub.image_url && <img src={pub.image_url} alt="" loading="lazy" />}
      <span className="pb-play-ic"><Play /></span>
      <small>Voir la vidéo ↗</small>
    </a>
  );
}

function Lightbox({ pub, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (pub && d && !d.open) d.showModal();
  }, [pub]);
  if (!pub) return null;
  return (
    <dialog ref={ref} className="pb-box" aria-label={pub.title} onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <figure>
        <img src={pub.image_url} alt={pub.title} />
        <figcaption><b>{pub.title}</b><span>{pub.summary}</span></figcaption>
      </figure>
      <button type="button" className="pb-close" onClick={() => ref.current?.close()} aria-label="Fermer l’image">×</button>
    </dialog>
  );
}

function Card({ pub, onZoom }) {
  const k = kindOf(pub);
  return (
    <article className={'pb-card k-' + k.id}>
      {k.id === 'video' && <Video pub={pub} />}
      {k.id === 'image' && (
        <button type="button" className="pb-media pb-zoom" onClick={() => onZoom(pub)} aria-label={`Agrandir l’image : ${pub.title}`}>
          <img src={pub.image_url} alt="" loading="lazy" />
        </button>
      )}
      {k.id === 'annonce' && pub.image_url && (
        <div className="pb-media"><img src={pub.image_url} alt="" loading="lazy" /></div>
      )}
      <div className="pb-body">
        <p className="pb-meta">
          <span className="pb-kind">{k.one}</span>
          <time dateTime={pub.published_on}>{formatDay(pub.published_on)}</time>
        </p>
        <h3>{pub.title}</h3>
        <p className="pb-text">{pub.summary}</p>
        {pub.link_url && (
          <a className="pb-link" href={pub.link_url} target="_blank" rel="noopener noreferrer">
            En savoir plus <span aria-hidden="true">↗</span><span className="sr">(nouvel onglet)</span>
          </a>
        )}
      </div>
    </article>
  );
}

/** Annonces, vidéos et images publiées depuis l'espace d'administration. La section n'apparaît que s'il y en a. */
export default function Publications() {
  const publications = useContent('publications');
  const [filter, setFilter] = useState('');
  const [zoom, setZoom] = useState(null);
  if (!publications.length) return null;

  const present = KINDS.filter((k) => publications.some((p) => kindOf(p).id === k.id));
  const visible = filter ? publications.filter((p) => kindOf(p).id === filter) : publications;

  return (
    <section id="publications" className="pb">
      <div className="wrap">
        <Heading eyebrow="Publications" title="Annonces, vidéos et images" />
        {present.length > 1 && (
          <div className="pb-filters" role="group" aria-label="Filtrer les publications">
            <button type="button" aria-pressed={filter === ''} onClick={() => setFilter('')}>Tout ({publications.length})</button>
            {present.map((k) => (
              <button type="button" key={k.id} aria-pressed={filter === k.id} onClick={() => setFilter(k.id)}>
                {k.label} ({publications.filter((p) => kindOf(p).id === k.id).length})
              </button>
            ))}
          </div>
        )}
        <div className="pb-grid">
          {visible.map((p) => <Card key={p.id} pub={p} onZoom={setZoom} />)}
        </div>
      </div>
      <Lightbox pub={zoom} onClose={() => setZoom(null)} />
    </section>
  );
}
