import { useEffect, useRef } from 'react';
import ImageSlot from './ImageSlot';
import { useLightbox } from '../context/LightboxContext';

export default function Lightbox() {
  const { index, items, close, go } = useLightbox();
  const isOpen = index !== null;
  const touchXRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close, go]);

  const onTouchStart = (e) => {
    touchXRef.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchXRef.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchXRef.current = null;
  };

  const current = index !== null ? items[index] : null;

  return (
    <div
      className={`lb ${isOpen ? 'open' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <button type="button" className="lb-close" aria-label="Chiudi" onClick={close}>
        ✕
      </button>
      <button
        type="button"
        className="lb-arrow lb-prev"
        aria-label="Precedenti"
        onClick={() => go(-1)}
        disabled={index === 0}
      >
        ←
      </button>
      <button
        type="button"
        className="lb-arrow lb-next"
        aria-label="Successive"
        onClick={() => go(1)}
        disabled={index === items.length - 1}
      >
        →
      </button>
      <div className="lb-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="lb-row" style={{ transform: `translateX(-${(index ?? 0) * 100}%)` }}>
          {items.map((item) => (
            <div className="lb-slide" key={item.id}>
              <ImageSlot id={item.id} alt={item.title} fit="contain" className="lb-img" />
            </div>
          ))}
        </div>
      </div>
      <div className="lb-meta">
        <div className="lb-cap">{current?.title}</div>
        <div className="lb-tag">{current?.catLabel}</div>
        <div className="lb-count">
          {current !== null && index !== null ? `${index + 1} / ${items.length}` : ''}
        </div>
      </div>
    </div>
  );
}
