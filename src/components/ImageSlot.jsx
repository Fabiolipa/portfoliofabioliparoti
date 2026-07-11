import { images } from '../data/images';

// Le foto della griglia si vedono piccole (2-4 colonne): caricano la versione
// leggera in /photos/thumb/. La lightbox e le foto grandi usano il full-res.
// Se la thumb non esiste (foto appena aggiunta e non ancora ottimizzata),
// onError ricarica automaticamente il full-res: il sito funziona sempre.
export default function ImageSlot({
  id,
  alt = '',
  className = '',
  style,
  fit = 'cover',
  loading = 'lazy',
  variant = 'full',
  fetchPriority = 'auto',
}) {
  const src = images[id];

  if (!src) {
    return (
      <div
        className={`image-slot-placeholder ${className}`}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...style }}
      >
        <span>
          {alt || 'foto'}
          <br />
          <small>src/data/images.js → '{id}'</small>
        </span>
      </div>
    );
  }

  const displaySrc = variant === 'thumb' ? src.replace('/photos/', '/photos/thumb/') : src;

  return (
    <img
      src={displaySrc}
      alt={alt}
      className={className}
      style={{ ...style, objectFit: fit }}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={(e) => {
        const img = e.currentTarget;
        // Fallback una sola volta al full-res se la thumb manca (evita loop).
        if (img.dataset.fellBack || img.getAttribute('src') === src) return;
        img.dataset.fellBack = '1';
        img.src = src;
      }}
    />
  );
}
