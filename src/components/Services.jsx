import Reveal from './Reveal';
import ScrambleLabel from './ScrambleLabel';

const SERVICES = [
  { num: '01', title: 'Eventi', desc: 'Conferenze, cene aziendali e feste private.' },
  {
    num: '02',
    title: 'Festivals',
    desc: 'Festival di musica e cultura, seguiti dall’inizio alla fine.',
  },
  {
    num: '03',
    title: 'Concerti',
    desc: 'Live, ritratti degli artisti e momenti dietro le quinte.',
  },
  {
    num: '04',
    title: 'Ritratti',
    desc: 'Ritratti singoli, di famiglia o per lavoro.',
  },
  { num: '05', title: 'Brands', desc: 'Foto per il tuo prodotto, negozio o attività.' },
  {
    num: '06',
    title: 'Social Media',
    desc: 'Contenuti pensati per Instagram e i social.',
  },
];

export default function Services() {
  return (
    <section id="services" className="services">
      <Reveal className="px section-head">
        <ScrambleLabel text="// Cosa Fotografo" />
        <h2 className="section-title">SERVIZI.</h2>
        <p className="section-lead">
          Sei ambiti, un solo approccio: raccontare le persone e i momenti così come sono.
        </p>
      </Reveal>

      <div className="px svc-wrap">
        <Reveal className="svc-grid">
          {SERVICES.map((s) => (
            <div className="svc-card" key={s.num}>
              <div className="svc-num">{s.num}</div>
              <h3 className="svc-h">{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
