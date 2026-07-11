import { useRef, useState } from 'react';
import Reveal from './Reveal';
import ScrambleLabel from './ScrambleLabel';
import { CONTACT_EMAIL, WEB3FORMS_ACCESS_KEY, WHATSAPP_NUMBER } from '../data/config';

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 7 10-7" />
    </svg>
  );
}

export default function Contact() {
  const formRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const typeRef = useRef(null);
  const msgRef = useRef(null);
  const [submitting, setSubmitting] = useState(false);
  const [note, setNote] = useState({
    text: '// Ti risponderò appena possibile',
    tone: 'muted',
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const type = typeRef.current.value;
    const msg = msgRef.current.value.trim();

    if (!name || !msg) {
      setNote({ text: '// Inserisci almeno nome e messaggio', tone: 'alert' });
      (!name ? nameRef : msgRef).current.focus();
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setNote({
        text: '// Form non ancora attivo — vedi src/data/config.js',
        tone: 'alert',
      });
      return;
    }

    setSubmitting(true);
    setNote({ text: '// Invio in corso…', tone: 'muted' });

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Richiesta ${type || 'progetto'} — ${name}`,
          from_name: name,
          name,
          email: email || 'non fornita',
          'Tipo di progetto': type,
          Messaggio: msg,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setNote({ text: '// Messaggio inviato — ti risponderò a breve', tone: 'muted' });
        formRef.current?.reset();
      } else {
        throw new Error(data.message || 'invio non riuscito');
      }
    } catch {
      setNote({
        text: '// Invio non riuscito — riprova o scrivimi su WhatsApp',
        tone: 'alert',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="px contact-grid">
        <Reveal className="contact-left">
          <ScrambleLabel text="// Contatti" />
          <h2 className="section-title contact-title">LET&rsquo;S SHOOT.</h2>
          <p className="contact-copy">
            Hai un evento in arrivo o un&rsquo;idea in mente? Scrivimi due righe, ti rispondo in
            fretta.
          </p>
          <div className="contact-links">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link contact-link--outline"
            >
              <WhatsAppIcon /> WhatsApp
            </a>
            <a
              href="https://www.instagram.com/streetandframes/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link contact-link--outline"
            >
              <InstagramIcon /> Instagram
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="contact-link contact-link--outline">
              <EmailIcon /> Email
            </a>
          </div>
        </Reveal>

        <Reveal className="contact-right">
          <form
            id="quickForm"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            className="quick-form"
          >
            <div className="quick-form-head">
              <div className="quick-form-title">RICHIESTA VELOCE</div>
              <div className="quick-form-dot" />
            </div>
            <div>
              <label className="f-lab" htmlFor="qfName">
                Nome
              </label>
              <input
                ref={nameRef}
                className="f-in"
                id="qfName"
                type="text"
                placeholder="Il tuo nome"
                autoComplete="name"
              />
            </div>
            <div>
              <label className="f-lab" htmlFor="qfEmail">
                Email
              </label>
              <input
                ref={emailRef}
                className="f-in"
                id="qfEmail"
                type="email"
                placeholder="tu@email.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="f-lab" htmlFor="qfType">
                Tipo di progetto
              </label>
              <select ref={typeRef} className="f-in" id="qfType" defaultValue="Evento">
                <option>Evento</option>
                <option>Concerto / Festival</option>
                <option>Ritratto</option>
                <option>Brand / Social</option>
                <option>Altro</option>
              </select>
            </div>
            <div>
              <label className="f-lab" htmlFor="qfMsg">
                Messaggio
              </label>
              <textarea
                ref={msgRef}
                className="f-in"
                id="qfMsg"
                placeholder="Data, luogo, due righe sul progetto…"
              />
            </div>
            <button type="submit" className="qf-btn" disabled={submitting}>
              <span>{submitting ? 'Invio…' : 'Invia richiesta'}</span>
              <span aria-hidden="true">→</span>
            </button>
            <div className={`quick-form-note ${note.tone === 'alert' ? 'quick-form-note--alert' : ''}`}>
              {note.text}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
