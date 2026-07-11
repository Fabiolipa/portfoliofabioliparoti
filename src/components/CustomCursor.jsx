import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const vfRef = useRef(null);

  useEffect(() => {
    if (!(window.matchMedia && window.matchMedia('(pointer:fine)').matches)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    root.classList.add('cursor-on');

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let dx = mx;
    let dy = my;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!root.classList.contains('loaded')) root.classList.add('loaded');
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf;
    const loop = () => {
      rx += (mx - rx) * 0.35;
      ry += (my - ry) * 0.35;
      dx += (mx - dx) * 0.9;
      dy += (my - dy) * 0.9;
      if (vfRef.current) vfRef.current.style.transform = `translate(${rx}px, ${ry}px)`;
      if (dotRef.current) dotRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    const onOver = (e) => {
      if (e.target.closest('.ih')) vfRef.current?.classList.add('view');
      if (e.target.closest('a, button')) vfRef.current?.classList.add('hover');
    };
    const onOut = (e) => {
      if (e.target.closest('.ih')) vfRef.current?.classList.remove('view');
      if (e.target.closest('a, button')) vfRef.current?.classList.remove('hover');
    };
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      root.classList.remove('cursor-on', 'loaded');
    };
  }, []);

  return (
    <>
      <div className="cursor-vf" ref={vfRef}>
        <span className="vf-corner vf-tl" />
        <span className="vf-corner vf-tr" />
        <span className="vf-corner vf-bl" />
        <span className="vf-corner vf-br" />
        <span className="vf-label">VIEW</span>
      </div>
      <div className="cursor-dot" ref={dotRef} />
    </>
  );
}
