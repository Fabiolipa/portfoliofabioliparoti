import FadeUp from './FadeUp';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '../data/config';

const NAV = [
  { href: '#portfolio', label: 'Lavori' },
  { href: '#about', label: 'Chi sono' },
  { href: '#services', label: 'Servizi' },
  { href: '#contact', label: 'Contatti' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <FadeUp className="footer-cta px">
        <div className="footer-cta-eyebrow">
          <span className="footer-cta-dot" />
          Disponibile per nuovi progetti
        </div>
        <a href="#contact" className="footer-cta-link">
          <span>
            Iniziamo a<br />
            lavorare insieme.
          </span>
          <span className="footer-cta-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </FadeUp>

      <div className="footer-main px">
        <div className="footer-col footer-col--brand">
          <a href="#hero" className="footer-brand">
            <div className="footer-mark">
              <div />
            </div>
            <div>
              <div className="footer-name">FABIO LIPAROTI</div>
              <div className="footer-role">FOTOGRAFO · ITALIA</div>
            </div>
          </a>
          <p className="footer-tagline">
            Eventi, concerti, street e ritratti. Fermo l&rsquo;attimo prima — quello vero, quello
            che non si ripete.
          </p>
        </div>

        <nav className="footer-col">
          <div className="footer-col-title">Naviga</div>
          <ul>
            {NAV.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <div className="footer-col-title">Scrivimi</div>
          <ul>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
            </li>
            <li>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <div className="footer-col-title">Seguimi</div>
          <ul>
            <li>
              <a
                href="https://www.instagram.com/streetandframes/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom px">
        <div className="footer-copy">© 2025 Fabio Liparoti — Tutti i diritti riservati</div>
        <a href="#hero" className="footer-top">
          Torna su <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
