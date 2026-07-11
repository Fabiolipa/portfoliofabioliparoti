import ImageSlot from './ImageSlot';
import Reveal from './Reveal';
import FadeUp from './FadeUp';
import ScrambleLabel from './ScrambleLabel';
import Button from './Button';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-grid">
        <FadeUp className="about-media">
          <ImageSlot id="about-portrait" alt="il tuo ritratto" className="about-img" variant="thumb" />
          <div className="about-scrim" />
        </FadeUp>

        <Reveal className="about-content">
          <ScrambleLabel text="// Chi Sono" />
          <h2 className="section-title about-title">THE PHOTOGRAPHER.</h2>
          <div className="rule" />
          <p className="about-copy">
            Sono <strong>Fabio Liparoti</strong>. Fotografo eventi e concerti da qualche anno, ma è
            per strada che ho imparato davvero a guardare le persone.
          </p>
          <p className="about-copy">
            Alla fine cerco sempre la stessa cosa, che sia un matrimonio o un concerto: quel momento
            in cui uno si lascia andare e viene fuori com&rsquo;è davvero. Ed è lì che scatto.
          </p>
          <p className="about-quote">&ldquo;Le pose non fanno per me. Aspetto, e basta.&rdquo;</p>
          <div>
            <Button href="#contact" variant="dk">
              Lavoriamo Insieme
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
