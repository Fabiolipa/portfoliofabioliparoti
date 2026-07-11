import { useEffect, useRef, useState } from 'react';
import { categories, portfolioItems, DOM_ORDER } from '../data/portfolio';
import ImageSlot from './ImageSlot';
import Reveal from './Reveal';
import ScrambleLabel from './ScrambleLabel';
import useInView from '../hooks/useInView';
import { useLightbox } from '../context/LightboxContext';

export default function Portfolio() {
  const [active, setActive] = useState('concerts');
  const { open } = useLightbox();
  const tabRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const selectCategory = (key) => {
    if (key === active) return;
    setActive(key);
  };

  useEffect(() => {
    const measure = () => {
      const el = tabRefs.current[active];
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    // Re-measure shortly after mount in case the web font swaps in late
    // and shifts button widths.
    const t = setTimeout(measure, 250);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, [active]);

  return (
    <section id="portfolio" className="portfolio">
      <Reveal className="px section-head">
        <ScrambleLabel text="// I lavori" />
        <h2 className="section-title">THE WORK.</h2>
        <p className="section-lead">Un po&rsquo; di quello che faccio, diviso per tipo.</p>
      </Reveal>

      <Reveal className="px cat-tabs">
        {categories.map((c) => (
          <button
            key={c.key}
            ref={(el) => {
              tabRefs.current[c.key] = el;
            }}
            type="button"
            className={`cat-btn ${active === c.key ? 'on' : ''}`}
            onClick={() => selectCategory(c.key)}
          >
            {c.label}
          </button>
        ))}
        <span
          className="cat-indicator"
          style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
        />
      </Reveal>

      {DOM_ORDER.map((key) => {
        const cat = categories.find((c) => c.key === key);
        return (
          <CategoryGrid
            key={key}
            catKey={key}
            catLabel={cat.label}
            active={active === key}
            items={portfolioItems[key]}
            onOpen={open}
          />
        );
      })}
    </section>
  );
}

function CategoryGrid({ catKey, catLabel, active, items, onOpen }) {
  const [ref, inView] = useInView();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    // Reveal (curtains wipe off) only once this category is both the active
    // tab AND scrolled into view. Going inactive resets it so switching back
    // replays the reveal.
    if (!active) {
      setEntered(false);
      return;
    }
    if (!inView) return;
    // Double rAF: guarantees the browser paints the covered state at least
    // once before we flip the class, so the CSS transition always fires
    // instead of being coalesced away.
    let raf2;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setEntered(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [active, inView]);

  return (
    <div
      ref={ref}
      className={`cat-grid cat-grid--${catKey} ${catKey === 'portraits' ? 'cat-grid--portrait' : ''} px ${entered ? 'in' : ''}`}
      data-reveal
      style={{ display: active ? 'grid' : 'none' }}
    >
      {items.map((item, i) => (
        <div
          key={item.id}
          className="ih"
          onClick={() => onOpen(items.map((it) => ({ ...it, catLabel })), i)}
        >
          <div className="ih-in">
            <ImageSlot id={item.id} alt={`${item.title} — trascina qui`} className="tile-img" variant="thumb" />
          </div>
          <div className="ih-ov">
            <span>{item.title}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
