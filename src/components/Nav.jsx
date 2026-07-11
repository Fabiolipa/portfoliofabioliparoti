import { useEffect, useState } from 'react';
import Button from './Button';
import { CONTACT_EMAIL } from '../data/config';

const LINKS = [
  { href: '#portfolio', label: 'Lavori' },
  { href: '#about', label: 'Chi sono' },
  { href: '#services', label: 'Servizi' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 60);
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav id="fl-nav" className={scrolled ? 'scrolled' : ''}>
        <a href="#hero" className="nav-brand" onClick={closeMenu}>
          <div className="nav-mark">
            <div />
          </div>
          <div>
            <div className="nav-name">FABIO LIPAROTI</div>
            <div className="nav-role">FOTOGRAFO</div>
          </div>
        </a>

        <div className="nav-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <Button href="#contact" variant="r" className="nav-cta">
            Contatti
          </Button>
        </div>

        <button
          type="button"
          className={`nav-toggle ${menuOpen ? 'open' : ''}`}
          aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`nav-mobile ${menuOpen ? 'open' : ''}`}>
        <div className="nav-mobile-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={closeMenu}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nav-mobile-cta" onClick={closeMenu}>
            Contatti
          </a>
        </div>
        <div className="nav-mobile-foot">
          <a href="https://www.instagram.com/streetandframes/" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
        </div>
      </div>
    </>
  );
}
