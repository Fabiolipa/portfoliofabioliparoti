import { useEffect, useRef } from 'react';

export default function useParallax(speed = 0.15, extraTransform = '') {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const centre = rect.top + rect.height / 2;
      const off = (centre - window.innerHeight / 2) / window.innerHeight;
      el.style.transform = `translateY(${(-off * speed * 100).toFixed(2)}px)${extraTransform}`;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [speed, extraTransform]);

  return ref;
}
