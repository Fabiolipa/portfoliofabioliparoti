import { useEffect, useRef, useState } from 'react';
import ImageSlot from './ImageSlot';
import Button from './Button';
import useScramble from '../hooks/useScramble';
import useParallax from '../hooks/useParallax';

const BG_IDS = ['hero-bg-1', 'hero-bg-2', 'hero-bg-3', 'hero-bg-4'];

export default function Hero({ ready = true }) {
  const [tagRef, tagDisplay] = useScramble('Con base in Italia', { enabled: ready });
  const bgParallaxRef = useParallax(0.16, ' scale(1.08)');
  const [bgIndex, setBgIndex] = useState(0);
  // Solo il primo sfondo carica all'avvio; gli altri 3 (e la rotazione)
  // partono dopo il primo paint, così l'apertura scarica 1 foto invece di 4.
  const [bgReady, setBgReady] = useState(false);

  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const [linesIn, setLinesIn] = useState([false, false]);

  useEffect(() => {
    if (!ready) return;

    const timers = [140, 290].map((delay, i) =>
      setTimeout(() => {
        setLinesIn((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, delay),
    );

    const glitchTimer = setTimeout(() => {
      // 2s cycle per line, the two lines offset by 1s, so a glitch burst
      // fires on the name roughly once every second.
      [line1Ref, line2Ref].forEach((ref, i) => {
        if (ref.current) {
          ref.current.style.animation = `glitch 2s linear ${(-i * 1).toFixed(1)}s infinite`;
        }
      });
    }, 1700);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(glitchTimer);
    };
  }, [ready]);

  useEffect(() => {
    const t = setTimeout(() => setBgReady(true), 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!bgReady) return;
    const id = setInterval(() => setBgIndex((i) => (i + 1) % BG_IDS.length), 3000);
    return () => clearInterval(id);
  }, [bgReady]);

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" ref={bgParallaxRef}>
        {BG_IDS.map((id, i) => {
          // Gli sfondi 2-4 si montano solo dopo il primo paint.
          if (i > 0 && !bgReady) return null;
          return (
            <ImageSlot
              key={id}
              id={id}
              alt={`foto sfondo ${i + 1}`}
              className="hero-bg-layer"
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'auto'}
              style={{
                opacity: i === bgIndex ? 1 : 0,
                zIndex: i === bgIndex ? 4 : 1,
              }}
            />
          );
        })}
        <div className="hero-bg-scrim hero-bg-scrim-1" />
        <div className="hero-bg-scrim hero-bg-scrim-2" />
        <div className="hero-bg-scrim hero-bg-scrim-3" />
      </div>

      <div className={`hero-accent ${ready ? 'ha3' : 'hero-pending'}`} />

      <div className="px hero-content">
        <div className={`hero-tag ${ready ? 'ha3' : 'hero-pending'}`}>
          <span ref={tagRef}>{tagDisplay}</span>
          <span className="hero-tag-dot" />
        </div>

        <div className={`hl ${linesIn[0] ? 'in' : ''}`}>
          <span ref={line1Ref}>FABIO</span>
        </div>
        <div className={`hl hero-line-2 ${linesIn[1] ? 'in' : ''}`}>
          <span ref={line2Ref}>LIPAROTI</span>
        </div>

        <div className={`hero-meta ${ready ? 'ha4' : 'hero-pending'}`}>
          <div className="hero-meta-rule" />
          <div className="hero-meta-text">Eventi · Concerti · Street Photography · Ritratti</div>
        </div>

        <p className={`hero-copy ${ready ? 'ha5' : 'hero-pending'}`}>
          Faccio foto a concerti, eventi e in giro per strada. Le pose non mi interessano molto: mi
          piace beccare le persone quando si dimenticano di me.
        </p>

        <div className={`hero-actions ${ready ? 'ha6' : 'hero-pending'}`}>
          <Button href="#portfolio" variant="r">
            Vedi Portfolio
          </Button>
          <Button href="#contact" variant="ol">
            Contattami
          </Button>
        </div>
      </div>

      <div className={`hero-scroll-hint ${ready ? 'ha6' : 'hero-pending'}`}>
        <div className="hero-scroll-line" />
        <span>Scorri</span>
      </div>
    </section>
  );
}
