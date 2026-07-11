import { useEffect, useRef, useState } from 'react';

const POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ/#*·0123456789';

export default function useScramble(text, { enabled = true } = {}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let intervalId;
    const run = () => {
      let frame = 0;
      intervalId = setInterval(() => {
        frame += 1;
        let out = '';
        for (let i = 0; i < text.length; i += 1) {
          const ch = text[i];
          if (ch === ' ') {
            out += ' ';
            continue;
          }
          out += i < frame / 1.5 ? ch : POOL[Math.floor(Math.random() * POOL.length)];
        }
        setDisplay(out);
        if (frame > text.length * 1.5 + 2) {
          clearInterval(intervalId);
          setDisplay(text);
        }
      }, 30);
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      run();
      return () => clearInterval(intervalId);
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.7 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(intervalId);
    };
  }, [text, enabled]);

  return [ref, display];
}
