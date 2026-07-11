import { useEffect, useRef, useState } from 'react';

export default function IntroLoader({ onDone }) {
  const [skip] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [exiting, setExiting] = useState(false);
  const elRef = useRef(null);

  useEffect(() => {
    if (skip) {
      onDone();
      return;
    }
    document.body.style.overflow = 'hidden';
    const t1 = setTimeout(() => setExiting(true), 500);
    return () => {
      clearTimeout(t1);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip]);

  useEffect(() => {
    if (!exiting) return;
    const el = elRef.current;
    if (!el) return;

    // Wait for the actual slide-up transition to finish (rather than a
    // guessed setTimeout) so the hero never starts fading in before the
    // curtain has genuinely cleared it.
    const onEnd = (e) => {
      if (e.propertyName !== 'transform') return;
      document.body.style.overflow = '';
      onDone();
    };
    el.addEventListener('transitionend', onEnd);
    return () => el.removeEventListener('transitionend', onEnd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exiting]);

  if (skip) return null;

  return (
    <div
      ref={elRef}
      className={`intro-loader ${exiting ? 'intro-loader--exit' : ''}`}
      aria-hidden="true"
    >
      <div className="intro-loader-mark">
        <span className="intro-loader-square">
          <span />
        </span>
        <span className="intro-loader-word">FABIO LIPAROTI</span>
      </div>
    </div>
  );
}
